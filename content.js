// Viki Pinyin Subtitles Extension
// Detects and overlays pinyin on Viki subtitles

// Storage helper: use sync if available, fall back to local (Orion/iOS compatibility)
const storage = chrome?.storage?.sync ?? chrome?.storage?.local ?? chrome?.storage;

class VikiPinyinOverlay {
  constructor() {
    this.isEnabled = true;
    this.observer = null;
    this.processedSubtitles = new Set();
    this.pinyinCache = new Map();
    
    this.init();
  }

  init() {
    const applySettings = (result) => {
      this.isEnabled = result?.enabled !== false; // default to true
      this.position = result?.position || 'above'; // 'above' or 'below'
      this.fontSize = result?.fontSize || '0.9em';
      
      if (this.isEnabled) {
        this.startObserving();
      }
    };

    if (storage) {
      storage.get(['enabled', 'position', 'fontSize'], (result) => applySettings(result));
    } else {
      applySettings({});
    }

    // Listen for settings changes
    chrome?.storage?.onChanged?.addListener((changes) => {
      if (changes.enabled) {
        this.isEnabled = changes.enabled.newValue;
        if (this.isEnabled) {
          this.startObserving();
        } else {
          this.stopObserving();
        }
      }
      if (changes.position) {
        this.position = changes.position.newValue;
        this.updateAllPinyin();
      }
      if (changes.fontSize) {
        this.fontSize = changes.fontSize.newValue;
        this.updateAllPinyin();
      }
    });
  }

  startObserving() {
    if (this.observer) {
      this.stopObserving();
    }

    // Viki uses different subtitle containers depending on the player
    // We'll observe multiple possible selectors for Viki's player
    // Also look for elements that might contain Chinese text even if not obviously subtitles
    const subtitleSelectors = [
      '.vjs-text-track-display', // Video.js subtitle display
      '.vjs-text-track', // Video.js text track
      '.vjs-caption', // Video.js captions
      '.vjs-text-track-cue', // Video.js cue elements
      '.vjs-text-track-cue-text', // Video.js cue text
      '.subtitle', // Generic subtitle class
      '.caption', // Generic caption class
      '.vplayer-subtitle', // Viki player subtitle
      '.viki-subtitle', // Viki subtitle
      'div[class*="subtitle"]', // Any div with subtitle in class
      'div[class*="caption"]', // Any div with caption in class
      'div[class*="text-track"]', // Text track elements
      'span[class*="subtitle"]', // Subtitle spans
      'span[class*="caption"]', // Caption spans
      '.player-subtitle', // Player subtitle
      '[data-subtitle]', // Elements with subtitle data attribute
      '[role="caption"]', // ARIA caption role
      '.srt-subtitle', // SRT subtitle elements
      // Also check for any element with Chinese characters in player area
      'div[class*="vjs"]', // Video.js elements
      'span[class*="vjs"]' // Video.js spans
    ];

    // Find the video player container for Viki
    const playerContainer = document.querySelector('.vplayer') || 
                           document.querySelector('.viki-player') ||
                           document.querySelector('.vjs-player') ||
                           document.querySelector('.video-player') ||
                           document.querySelector('[class*="player"]') ||
                           document.querySelector('video')?.parentElement ||
                           document.body;

    // Use MutationObserver to watch for subtitle changes
    this.observer = new MutationObserver((mutations) => {
      if (!this.isEnabled) return;
      
      mutations.forEach((mutation) => {
        // Watch for text changes in existing nodes
        if (mutation.type === 'characterData' || mutation.type === 'childList') {
          mutation.addedNodes.forEach((node) => {
            if (node.nodeType === 1) { // Element node
              this.processSubtitleNode(node);
            } else if (node.nodeType === 3 && node.textContent) { // Text node
              // Check if text node contains Chinese and find parent element
              if (/[\u4e00-\u9fff\u3400-\u4dbf\uf900-\ufaff]/.test(node.textContent)) {
                const parent = node.parentElement;
                if (parent) {
                  this.processSubtitleElement(parent);
                }
              }
            }
          });
        }
      });

      // Also check existing subtitle elements more aggressively
      subtitleSelectors.forEach(selector => {
        try {
          const elements = document.querySelectorAll(selector);
          elements.forEach(el => {
            // Check if element or its children contain Chinese
            if (el.textContent && /[\u4e00-\u9fff\u3400-\u4dbf\uf900-\ufaff]/.test(el.textContent)) {
              this.processSubtitleElement(el);
            }
            // Don't process child elements if parent was processed to avoid duplicates
            // The processSubtitleElement function will handle checking for existing overlays
          });
        } catch (e) {
          // Selector might not be valid, continue
        }
      });
    });

    this.observer.observe(playerContainer, {
      childList: true,
      subtree: true,
      characterData: true
    });

    // Initial scan - do multiple scans to catch subtitles that load later
    const scanForSubtitles = () => {
      // Scan using selectors
      subtitleSelectors.forEach(selector => {
        try {
          const elements = document.querySelectorAll(selector);
          elements.forEach(el => {
            if (el.textContent && /[\u4e00-\u9fff\u3400-\u4dbf\uf900-\ufaff]/.test(el.textContent)) {
              this.processSubtitleElement(el);
            }
          });
        } catch (e) {
          // Continue
        }
      });
      
      // Also scan all elements in player area for Chinese text
      const player = document.querySelector('.vplayer') || 
                    document.querySelector('.viki-player') ||
                    document.querySelector('.vjs-player') ||
                    document.querySelector('video')?.parentElement;
      
      if (player) {
        const allElements = player.querySelectorAll('*');
        allElements.forEach(el => {
          if (el.textContent && 
              el.textContent.trim().length > 0 && 
              el.textContent.trim().length < 500 &&
              /[\u4e00-\u9fff\u3400-\u4dbf\uf900-\ufaff]/.test(el.textContent)) {
            this.processSubtitleElement(el);
          }
        });
      }
    };
    
    // Multiple scans at different intervals to catch subtitles that load at different times
    setTimeout(scanForSubtitles, 500);
    setTimeout(scanForSubtitles, 1000);
    setTimeout(scanForSubtitles, 2000);
    setTimeout(scanForSubtitles, 3000);
  }

  stopObserving() {
    if (this.observer) {
      this.observer.disconnect();
      this.observer = null;
    }
    // Remove all pinyin overlays
    document.querySelectorAll('.pinyin-overlay').forEach(el => el.remove());
    this.processedSubtitles.clear();
  }

  processSubtitleNode(node) {
    // Check if node itself is a subtitle
    if (this.isSubtitleElement(node)) {
      this.processSubtitleElement(node);
    }
    
    // Check children - process all subtitle elements
    // The duplicate prevention in processSubtitleElement will handle duplicates
    if (node.querySelectorAll) {
      node.querySelectorAll('*').forEach(child => {
        if (this.isSubtitleElement(child)) {
          this.processSubtitleElement(child);
        }
      });
    }
  }

  isSubtitleElement(element) {
    if (!element || !element.textContent) return false;
    
    const text = element.textContent.trim();
    if (!text || text.length === 0) return false;
    
    // Check if text contains Chinese characters (including extended ranges)
    const hasChinese = /[\u4e00-\u9fff\u3400-\u4dbf\uf900-\ufaff]/.test(text);
    if (!hasChinese) return false;
    
    // Check if it's likely a subtitle (not too long, not navigation)
    // Allow longer text for multi-line subtitles
    if (text.length > 500) return false;
    
    // Check if it's in a video player area (Viki-specific)
    const playerArea = element.closest('.vplayer') || 
                      element.closest('.viki-player') ||
                      element.closest('.vjs-player') ||
                      element.closest('.video-player') ||
                      element.closest('[class*="player"]') ||
                      element.closest('video')?.parentElement ||
                      element.closest('[class*="subtitle"]') ||
                      element.closest('[class*="caption"]') ||
                      element.closest('[class*="text-track"]');
    
    // Also check if element itself looks like a subtitle container
    const isSubtitleLike = element.className && (
      element.className.includes('subtitle') ||
      element.className.includes('caption') ||
      element.className.includes('text-track') ||
      element.className.includes('vjs-text') ||
      element.getAttribute('role') === 'caption' ||
      element.getAttribute('aria-label')?.toLowerCase().includes('subtitle')
    );
    
    return !!playerArea || isSubtitleLike;
  }

  processSubtitleElement(element) {
    if (!element || !this.isEnabled) return;
    
    // Avoid processing the same element multiple times
    const elementId = this.getElementId(element);
    if (this.processedSubtitles.has(elementId)) {
      return;
    }

    const text = element.textContent.trim();
    if (!text || text.length === 0) return;

    // Check if already has pinyin overlay directly in this element
    if (element.querySelector('.pinyin-overlay')) {
      this.processedSubtitles.add(elementId);
      return;
    }

    // Check if there's already a pinyin overlay very close (within 20px) - likely duplicate
    const existingOverlays = document.querySelectorAll('.pinyin-overlay');
    const elementRect = element.getBoundingClientRect();
    for (const overlay of existingOverlays) {
      const overlayRect = overlay.getBoundingClientRect();
      const distance = Math.abs(overlayRect.top - elementRect.top) + 
                      Math.abs(overlayRect.left - elementRect.left);
      // Only skip if overlay is very close (within 20px) AND has same pinyin
      if (distance < 20) {
        const overlayText = overlay.textContent.trim();
        const pinyin = this.textToPinyin(text);
        if (overlayText === pinyin) {
          this.processedSubtitles.add(elementId);
          return;
        }
      }
    }

    // Generate pinyin
    const pinyin = this.textToPinyin(text);
    if (!pinyin || pinyin === text) {
      return; // No pinyin generated or same as original
    }

    // Create pinyin overlay
    this.createPinyinOverlay(element, pinyin);
    this.processedSubtitles.add(elementId);
  }

  getElementId(element) {
    // Create a unique ID based on element position and text
    const rect = element.getBoundingClientRect();
    return `${rect.top}-${rect.left}-${element.textContent.substring(0, 20)}`;
  }

  textToPinyin(text) {
    // Check cache first
    if (this.pinyinCache.has(text)) {
      return this.pinyinCache.get(text);
    }

    try {
      // Use pinyin-pro library if available
      // The library may export as a global, module, or UMD
      let pinyinLib = null;
      
      // Try different ways to access the library
      if (typeof window !== 'undefined' && window.pinyinPro) {
        pinyinLib = window.pinyinPro;
      } else if (typeof pinyinPro !== 'undefined') {
        pinyinLib = pinyinPro;
      } else if (typeof module !== 'undefined' && module.exports) {
        // Try CommonJS
        try {
          pinyinLib = require('./lib/pinyin-pro.min.js');
        } catch (e) {
          // Not available
        }
      }
      
      if (pinyinLib && typeof pinyinLib.pinyin === 'function') {
        // Convert Chinese characters to pinyin with tone marks
        const pinyin = pinyinLib.pinyin(text, {
          toneType: 'symbol', // Use tone marks (mā, má, mǎ, mà)
          pattern: 'pinyin',
          type: 'string'
        });
        
        if (pinyin && pinyin !== text) {
          this.pinyinCache.set(text, pinyin);
          return pinyin;
        }
      } else {
        // Fallback: simple character-by-character conversion if library not loaded
        console.warn('Pinyin library not loaded, using fallback');
      }
    } catch (e) {
      console.error('Pinyin conversion error:', e);
    }

    return text;
  }

  createPinyinOverlay(originalElement, pinyin) {
    // Only remove overlays that are very close (within 15px) - likely true duplicates
    const elRect = originalElement.getBoundingClientRect();
    document.querySelectorAll('.pinyin-overlay').forEach(ov => {
      const ovRect = ov.getBoundingClientRect();
      const distance = Math.abs(ovRect.top - elRect.top) + Math.abs(ovRect.left - elRect.left);
      // Only remove if very close AND same pinyin text
      if (distance < 15 && ov.textContent.trim() === pinyin.trim()) {
        ov.remove();
      }
    });
    
    // Create overlay element
    const overlay = document.createElement('div');
    overlay.className = 'pinyin-overlay';
    overlay.textContent = pinyin;
    overlay.setAttribute('data-position', this.position);
    overlay.setAttribute('data-original-text', originalElement.textContent.trim().substring(0, 50));
    
    // Style the overlay
    overlay.style.cssText = `
      position: absolute;
      left: 50%;
      transform: translateX(-50%);
      ${this.position === 'above' ? 'bottom: 100%;' : 'top: 100%;'}
      margin-${this.position === 'above' ? 'bottom' : 'top'}: 0.3em;
      font-size: ${this.fontSize};
      color: rgba(255, 255, 255, 0.9);
      background: rgba(0, 0, 0, 0.7);
      padding: 0.2em 0.5em;
      border-radius: 4px;
      white-space: nowrap;
      pointer-events: none;
      z-index: 10000;
      font-family: Arial, sans-serif;
      text-shadow: 1px 1px 2px rgba(0, 0, 0, 0.8);
    `;

    // Position relative to original element
    const originalRect = originalElement.getBoundingClientRect();
    const container = originalElement.closest('.vjs-text-track-display') || 
                     originalElement.closest('.vplayer') ||
                     originalElement.closest('.viki-player') ||
                     originalElement.closest('[class*="player"]') ||
                     originalElement.parentElement ||
                     document.body;

    // Make container position relative if needed
    const containerStyle = window.getComputedStyle(container);
    if (containerStyle.position === 'static') {
      container.style.position = 'relative';
    }

    // Append overlay
    container.appendChild(overlay);

    // Update position on scroll/resize
    const updatePosition = () => {
      const rect = originalElement.getBoundingClientRect();
      const containerRect = container.getBoundingClientRect();
      
      overlay.style.left = `${rect.left - containerRect.left + rect.width / 2}px`;
      overlay.style.transform = 'translateX(-50%)';
      
      if (this.position === 'above') {
        overlay.style.bottom = `${containerRect.bottom - rect.top}px`;
      } else {
        overlay.style.top = `${rect.bottom - containerRect.top}px`;
      }
    };

    updatePosition();
    
    // Update on window events
    const events = ['scroll', 'resize'];
    events.forEach(event => {
      window.addEventListener(event, updatePosition, { passive: true });
    });

    // Clean up when original element is removed
    const cleanupObserver = new MutationObserver(() => {
      if (!document.contains(originalElement)) {
        overlay.remove();
        cleanupObserver.disconnect();
        this.processedSubtitles.delete(this.getElementId(originalElement));
      }
    });
    cleanupObserver.observe(document.body, { childList: true, subtree: true });
  }

  updateAllPinyin() {
    // Remove all existing overlays and reprocess
    document.querySelectorAll('.pinyin-overlay').forEach(el => el.remove());
    this.processedSubtitles.clear();
    
    if (this.isEnabled) {
      setTimeout(() => {
        const subtitleSelectors = [
          '.vjs-text-track-display',
          '.vjs-text-track',
          '.subtitle',
          '.caption',
          '.vplayer-subtitle',
          'div[class*="subtitle"]',
          'div[class*="caption"]',
          'div[class*="text-track"]'
        ];
        
        subtitleSelectors.forEach(selector => {
          try {
            const elements = document.querySelectorAll(selector);
            elements.forEach(el => {
              if (this.isSubtitleElement(el)) {
                this.processedSubtitles.delete(this.getElementId(el));
                this.processSubtitleElement(el);
              }
            });
          } catch (e) {
            // Continue
          }
        });
      }, 100);
    }
  }
}

// Initialize when page loads
if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', () => {
    new VikiPinyinOverlay();
  });
} else {
  new VikiPinyinOverlay();
}

// Reinitialize on navigation (Viki is a SPA)
let lastUrl = location.href;
new MutationObserver(() => {
  const url = location.href;
  if (url !== lastUrl) {
    lastUrl = url;
    // Small delay to let Viki load the new page
    setTimeout(() => {
      if (!window.vikiPinyinInstance) {
        window.vikiPinyinInstance = new VikiPinyinOverlay();
      }
    }, 2000);
  }
}).observe(document, { subtree: true, childList: true });


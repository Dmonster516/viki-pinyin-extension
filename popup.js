// Popup script for Viki Pinyin Extension

// Storage helper: use sync if available, fall back to local (Orion/iOS compatibility)
const storage = chrome?.storage?.sync ?? chrome?.storage?.local ?? chrome?.storage;

document.addEventListener('DOMContentLoaded', () => {
  const toggle = document.getElementById('toggle');
  const positionSelect = document.getElementById('position');
  const fontSizeSelect = document.getElementById('fontSize');
  const status = document.getElementById('status');

  // Load saved settings
  const applySettings = (result) => {
    const enabled = result?.enabled !== false;
    const position = result?.position || 'above';
    const fontSize = result?.fontSize || '0.9em';
    toggle.classList.toggle('active', enabled);
    positionSelect.value = position;
    fontSizeSelect.value = fontSize;
  };
  if (storage) {
    storage.get(['enabled', 'position', 'fontSize'], (result) => applySettings(result));
  } else {
    applySettings({});
  }

  // Toggle enable/disable
  toggle.addEventListener('click', () => {
    const isActive = toggle.classList.contains('active');
    const newState = !isActive;
    
    toggle.classList.toggle('active', newState);
    const onSaved = () => {
      status.textContent = newState ? 'Pinyin overlay enabled' : 'Pinyin overlay disabled';
      if (chrome.tabs?.query) {
        chrome.tabs.query({ active: true, currentWindow: true }, (tabs) => {
          if (tabs[0]?.id) chrome.tabs.sendMessage(tabs[0].id, { action: 'toggle', enabled: newState });
        });
      }
    };
    if (storage) storage.set({ enabled: newState }, onSaved);
    else onSaved();
  });

  // Position change
  positionSelect.addEventListener('change', (e) => {
    const position = e.target.value;
    const onSaved = () => {
      status.textContent = `Pinyin position: ${position}`;
      if (chrome.tabs?.query) {
        chrome.tabs.query({ active: true, currentWindow: true }, (tabs) => {
          if (tabs[0]?.id) chrome.tabs.sendMessage(tabs[0].id, { action: 'updatePosition', position });
        });
      }
    };
    if (storage) storage.set({ position }, onSaved);
    else onSaved();
  });

  // Font size change
  fontSizeSelect.addEventListener('change', (e) => {
    const fontSize = e.target.value;
    const onSaved = () => {
      status.textContent = `Font size: ${fontSize}`;
      if (chrome.tabs?.query) {
        chrome.tabs.query({ active: true, currentWindow: true }, (tabs) => {
          if (tabs[0]?.id) chrome.tabs.sendMessage(tabs[0].id, { action: 'updateFontSize', fontSize });
        });
      }
    };
    if (storage) storage.set({ fontSize }, onSaved);
    else onSaved();
  });

  // Check if on Viki (chrome.tabs may not exist on Orion iOS)
  if (chrome.tabs?.query) {
    chrome.tabs.query({ active: true, currentWindow: true }, (tabs) => {
      if (tabs[0]?.url?.includes('viki.com')) {
        status.textContent = 'Ready to use on Viki';
      } else {
        status.textContent = 'Please navigate to Viki to use this extension';
        status.style.background = '#fff3cd';
      }
    });
  } else {
    status.textContent = 'Ready to use on Viki';
  }
});


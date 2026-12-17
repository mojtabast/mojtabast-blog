export const THEME_STORAGE_KEY = 'theme'

export const themeInitScript = `(function(){try{var t=localStorage.getItem(${JSON.stringify(
  THEME_STORAGE_KEY
)});if(t==='light'||t==='dark')document.documentElement.dataset.theme=t}catch(e){}})()`

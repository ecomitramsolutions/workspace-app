// Which Workspace this app opens. DEV for testing; switch to the LIVE /exec link at release.
// mode 'redirect' (default) opens the Workspace directly - works on every phone.
// mode 'frame' shows it inside this page (hides Google's banner) but Google blocks that on many phones.
window.WORKSPACE_APP = {
  env: 'DEV',
  mode: 'redirect',
  url: 'https://script.google.com/macros/s/AKfycby41buxNQmPxLDByPkfbg1_gQdjHIzDaLv3730XWiEOkLXMEwKa_jHL50FRq9tcItQA/exec'
};

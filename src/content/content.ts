chrome.runtime.onMessage.addListener((message) => {
  if (message.type === 'FILL_CREDENTIALS') {
    fillCredentials(message.username, message.password);
  }
});

function fillCredentials(username: string, password: string) {
  const inputs = document.querySelectorAll<HTMLInputElement>('input');

  let usernameField: HTMLInputElement | null = null;
  let passwordField: HTMLInputElement | null = null;

  for (const input of inputs) {
    if (!input.offsetParent) continue; // skip hidden

    if (input.type === 'password' && !passwordField) {
      passwordField = input;
    }

    if (
      !usernameField &&
      (input.type === 'text' || input.type === 'email' || input.type === 'tel') &&
      !input.readOnly
    ) {
      const name = (input.name + input.id + input.autocomplete).toLowerCase();
      if (
        name.includes('user') ||
        name.includes('email') ||
        name.includes('login') ||
        name.includes('name') ||
        input.type === 'email'
      ) {
        usernameField = input;
      }
    }
  }

  // Fallback: first visible text/email input before password field
  if (!usernameField && passwordField) {
    for (const input of inputs) {
      if (!input.offsetParent) continue;
      if (input === passwordField) break;
      if (input.type === 'text' || input.type === 'email') {
        usernameField = input;
        break;
      }
    }
  }

  if (usernameField && username) {
    setNativeValue(usernameField, username);
  }
  if (passwordField) {
    setNativeValue(passwordField, password);
  }
}

function setNativeValue(element: HTMLInputElement, value: string) {
  const setter = Object.getOwnPropertyDescriptor(
    HTMLInputElement.prototype,
    'value'
  )?.set;
  setter?.call(element, value);
  element.dispatchEvent(new Event('input', { bubbles: true }));
  element.dispatchEvent(new Event('change', { bubbles: true }));
}

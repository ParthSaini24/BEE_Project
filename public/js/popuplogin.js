document.addEventListener('DOMContentLoaded', () => {
  console.log('[popuplogin] DOM ready');
  const x = document.getElementById('overlay');
  const loginPopup = document.getElementById('loginPopup');
  const signupPopup = document.getElementById('signupPopup');
  const loginBtn = document.getElementById('login1');
  const signupBtn = document.getElementById('login2');
  const logSignContainer = document.querySelector('.log-sign');

  if (!loginBtn || !signupBtn || !logSignContainer) {
    console.error('[popuplogin] Essential elements missing:', {
      loginBtn: !!loginBtn,
      signupBtn: !!signupBtn,
      logSignContainer: !!logSignContainer
    });
    return;
  }
  function openPopup(type) {
    if (x) x.style.display = 'flex';
    if (type === 'login') {
      loginPopup?.classList.add('active');
      signupPopup?.classList.remove('active');
    } else {
      signupPopup?.classList.add('active');
      loginPopup?.classList.remove('active');
    }
  }
  function closePopup() {
    if (x) x.style.display = 'none';
    loginPopup?.classList.remove('active');
    signupPopup?.classList.remove('active');
  }
  function switchPopup(type) {
    if (type === 'login') {
      signupPopup?.classList.remove('active');
      setTimeout(() => loginPopup?.classList.add('active'), 100);
    } else {
      loginPopup?.classList.remove('active');
      setTimeout(() => signupPopup?.classList.add('active'), 100);
    }
  }
  if (x) {
    x.addEventListener('click', (e) => {
      if (e.target === x) closePopup();
    });
  }
 function setupShowPassword(checkboxId, inputId) {
    const checkbox = document.getElementById(checkboxId);
    const input = document.getElementById(inputId);
    if (checkbox && input) {
      checkbox.addEventListener('change', () => {
        input.type = checkbox.checked ? 'text' : 'password';
      });
    }
  }
  setupShowPassword('showLoginPassword', 'loginPassword');
  setupShowPassword('showSignupPassword', 'signupPassword');
  setupShowPassword('showSignupPassword', 'confirmSignupPassword');
  function validatePassword(password) {
    const pattern = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d).{8,}$/;
    return pattern.test(password);
  }
  function validateEmail(email) {
  const pattern = /^[^\s@]+@[^\s@]+\.[A-Za-z]{2,}$/;
  return pattern.test(email);
}
  window.openPopup = openPopup;
  window.switchPopup = switchPopup;
  window.closePopup = closePopup;
  const apiURL = 'http://localhost:3000/users';
  const signupForm = signupPopup?.querySelector('form');
  const loginForm = loginPopup?.querySelector('form');

  if (signupForm) {
    signupForm.addEventListener('submit', async (e) => {
      e.preventDefault();
      const username = document.getElementById('signupUsername')?.value?.trim() || '';
      const email = document.getElementById('signupEmail')?.value?.trim() || '';
      const password = document.getElementById('signupPassword')?.value?.trim() || '';
      const confirm = document.getElementById('confirmSignupPassword')?.value?.trim() || '';

      if (!username || !email || !password) {
        alert('Please fill all fields.');
        return;
      }
      if (!validatePassword(password)) {
      alert('Password must be at least 8 characters long and include uppercase, lowercase, and a number.');
      return;
      }
      if (!validateEmail(email)) {
      alert('Please enter a valid email address.');
      return;
      }
      if (password !== confirm) {
        alert('Passwords do not match!');
        return;
      }

      try {
        const checkRes = await fetch(`${apiURL}?email=${encodeURIComponent(email)}`);
        // User email ko parameter bana ke API ko GET request send krta hai.
        const existing = await checkRes.json();
        if (existing && existing.length > 0) {
          alert('User already exists. Please login.');
          return;
        }

        const newUser = { username, email, password };
        const res = await fetch(apiURL, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(newUser)
        });
        if (!res.ok) throw new Error('Signup failed');

        alert('Signup successful! Please login.');
        switchPopup('login');
      } catch (err) {
        console.error('[popuplogin] signup error', err);
        alert('Signup failed');
      }
    }); 
  }

  if (loginForm) {
    loginForm.addEventListener('submit', async (e) => {
      e.preventDefault();
      const email = document.getElementById('loginEmail')?.value?.trim() || '';
      const password = document.getElementById('loginPassword')?.value?.trim() || '';

      if (!email || !password) {
        alert('Please enter email and password.');
        return;
      }

      try {
        const res = await fetch(`${apiURL}?email=${encodeURIComponent(email)}&password=${encodeURIComponent(password)}`);
        const user = await res.json();
        if (user && user.length > 0) {
          localStorage.setItem('loggedInUser', JSON.stringify(user[0]));
          alert(`Welcome back, ${user[0].username}!`);
          closePopup();
          updateUserUI();
        } else {
          alert('Invalid email or password.');
        }
      } catch (err) {
        console.error('[popuplogin] login error', err);
        alert('Login failed.');
      }
    });
  }
  function updateUserUI() {
    const user = JSON.parse(localStorage.getItem('loggedInUser'));
    console.log('[popuplogin] updateUserUI user=', user);

    const oldLogout = document.getElementById('logoutBtn');
    if (oldLogout) oldLogout.remove();

    if (user) {
      loginBtn.style.display = 'none';
      signupBtn.style.display = 'none';

      const logoutBtn = document.createElement('button');
      logoutBtn.id = 'logoutBtn';
      logoutBtn.textContent = 'Log Out';
      logoutBtn.style.height = '50px';
      logoutBtn.style.width = '100px';
      logoutBtn.style.backgroundColor = 'transparent';
      logoutBtn.style.color = 'white';
      logoutBtn.style.border = '2px solid white';
      logoutBtn.style.fontStyle = 'italic';
      logoutBtn.addEventListener('mouseover', function() {
        logoutBtn.style.color = 'black';
        logoutBtn.style.backgroundColor = 'white';
      })
      logoutBtn.addEventListener('mouseleave', function() {
        logoutBtn.style.color = 'white';
        logoutBtn.style.backgroundColor = 'transparent';
      })
      logoutBtn.addEventListener('click', () => {
        localStorage.removeItem('loggedInUser');
        alert('Logged out successfully.');
        updateUserUI();
      });
        const userBox = document.createElement('div');
        userBox.id = 'userBox';
        userBox.style.display = 'flex';
        userBox.style.alignItems = 'center';
        userBox.style.gap = '10px';
        userBox.style.margin = '50px 10px';
        const icon = document.createElement('img');
        icon.src = 'https://cdn-icons-png.flaticon.com/512/3135/3135715.png';
        icon.alt = 'Profile';
        icon.style.width = '35px';
        icon.style.height = '35px';
        icon.style.borderRadius = '50%';

        const name = document.createElement('span');
        name.textContent = user.username;
        name.style.color = 'white';
        name.style.fontSize = '24px';
        name.style.fontWeight = '500';

        userBox.appendChild(icon);
        userBox.appendChild(name);

        logSignContainer.appendChild(userBox);

      logSignContainer.appendChild(logoutBtn);
    } else {
      loginBtn.style.display = 'inline-block';
      signupBtn.style.display = 'inline-block';
    }
  }
  updateUserUI();
  window._updateUserUI = updateUserUI;
});

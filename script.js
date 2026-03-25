/**
 * prototipo-login-b/script.js — Variante B (A/B)
 * Misma lógica que login base; UI por styles-ab-b.css + copy en index.html.
 */

(function () {
  'use strict';

  /** Usuarios “persistidos” solo en memoria durante la sesión de la pestaña */
  var usuariosRegistrados = [{ email: 'demo@demo.com', pass: 'demo123', usuario: 'Usuario demo' }];

  var sesionUsuario = null;

  var panelLogin = document.getElementById('panel-login');
  var panelRegistro = document.getElementById('panel-registro');
  var panelBienvenida = document.getElementById('panel-bienvenida');
  var tabLogin = document.getElementById('tab-login');
  var tabRegistro = document.getElementById('tab-registro');
  var formLogin = document.getElementById('form-login');
  var formRegistro = document.getElementById('form-registro');
  var loginError = document.getElementById('login-error');
  var regError = document.getElementById('reg-error');
  var welcomeTitle = document.getElementById('welcome-title');
  var welcomeMsg = document.getElementById('welcome-msg');

  function mostrarPanel(nombre) {
    var panels = { login: panelLogin, registro: panelRegistro, bienvenida: panelBienvenida };
    var keys = Object.keys(panels);
    for (var i = 0; i < keys.length; i++) {
      var k = keys[i];
      var p = panels[k];
      var on = k === nombre;
      p.classList.toggle('active', on);
      p.hidden = !on;
    }

    tabLogin.classList.toggle('active', nombre === 'login');
    tabRegistro.classList.toggle('active', nombre === 'registro');
    tabLogin.setAttribute('aria-selected', nombre === 'login' ? 'true' : 'false');
    tabRegistro.setAttribute('aria-selected', nombre === 'registro' ? 'true' : 'false');

    loginError.hidden = true;
    regError.hidden = true;
  }

  function buscarPorEmail(email) {
    var e = email.trim().toLowerCase();
    for (var i = 0; i < usuariosRegistrados.length; i++) {
      if (usuariosRegistrados[i].email.toLowerCase() === e) return usuariosRegistrados[i];
    }
    return null;
  }

  function validarPasswordRegistro(pass) {
    if (!pass || pass.length < 6) return 'La contraseña debe tener al menos 6 caracteres.';
    var tieneNum = /\d/.test(pass);
    if (!tieneNum) return 'La contraseña debe incluir al menos un número.';
    return null;
  }

  /** Listeners pestañas */
  tabLogin.addEventListener('click', function () {
    mostrarPanel('login');
  });

  tabRegistro.addEventListener('click', function () {
    mostrarPanel('registro');
  });

  var switchBtns = document.querySelectorAll('[data-switch]');
  for (var s = 0; s < switchBtns.length; s++) {
    switchBtns[s].addEventListener('click', function () {
      var target = this.getAttribute('data-switch');
      mostrarPanel(target);
    });
  }

  /** Envío login */
  formLogin.addEventListener('submit', function (e) {
    e.preventDefault();
    loginError.hidden = true;
    loginError.textContent = '';

    var email = formLogin.elements.email.value.trim();
    var pass = formLogin.elements.password.value;

    if (!email) {
      loginError.textContent = 'Indique un correo.';
      loginError.hidden = false;
      return;
    }
    if (!pass) {
      loginError.textContent = 'Indique la contraseña.';
      loginError.hidden = false;
      return;
    }

    var u = buscarPorEmail(email);
    if (!u || u.pass !== pass) {
      loginError.textContent = 'Credenciales incorrectas. Pruebe demo@demo.com / demo123';
      loginError.hidden = false;
      return;
    }

    sesionUsuario = u;
    welcomeTitle.textContent = 'Hola, ' + u.usuario;
    welcomeMsg.textContent = 'Bienvenido de nuevo. Esta es una pantalla de bienvenida simulada.';
    mostrarPanel('bienvenida');
    // Ocultar tabs cuando ya hay sesión (navegación un poco brusca)
    document.querySelector('.tabs').style.display = 'none';
  });

  /** Envío registro */
  formRegistro.addEventListener('submit', function (e) {
    e.preventDefault();
    regError.hidden = true;
    regError.textContent = '';

    var usuario = formRegistro.elements.usuario.value.trim();
    var email = formRegistro.elements.email.value.trim();
    var pass = formRegistro.elements.password.value;
    var terms = formRegistro.elements.terms.checked;

    if (usuario.length < 3) {
      regError.textContent = 'El usuario debe tener al menos 3 caracteres.';
      regError.hidden = false;
      return;
    }
    if (!email || email.indexOf('@') === -1) {
      regError.textContent = 'Correo no válido.';
      regError.hidden = false;
      return;
    }
    var errPass = validarPasswordRegistro(pass);
    if (errPass) {
      regError.textContent = errPass;
      regError.hidden = false;
      return;
    }
    if (!terms) {
      regError.textContent = 'Debe aceptar los términos para continuar.';
      regError.hidden = false;
      return;
    }
    if (buscarPorEmail(email)) {
      regError.textContent = 'Ya existe una cuenta con ese correo.';
      regError.hidden = false;
      return;
    }

    usuariosRegistrados.push({ email: email, pass: pass, usuario: usuario });
    sesionUsuario = { email: email, pass: pass, usuario: usuario };
    welcomeTitle.textContent = 'Hola, ' + usuario;
    welcomeMsg.textContent = 'Cuenta creada y sesión iniciada (simulado en esta página).';
    formRegistro.reset();
    mostrarPanel('bienvenida');
    document.querySelector('.tabs').style.display = 'none';
  });

  document.getElementById('btn-logout').addEventListener('click', function () {
    sesionUsuario = null;
    formLogin.reset();
    document.querySelector('.tabs').style.display = 'flex';
    mostrarPanel('login');
  });

  mostrarPanel('login');
})();

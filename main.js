// Menu tabs
const tabs = document.querySelectorAll('.tab');
const lists = document.querySelectorAll('.menu-list');

tabs.forEach((tab) => {
  tab.addEventListener('click', () => {
    tabs.forEach((t) => {
      t.classList.remove('is-active');
      t.setAttribute('aria-selected', 'false');
    });
    lists.forEach((l) => l.classList.remove('is-active'));
    tab.classList.add('is-active');
    tab.setAttribute('aria-selected', 'true');
    document.getElementById(tab.dataset.tab).classList.add('is-active');
  });
});

// Mobile navigation
const toggle = document.querySelector('.nav-toggle');
const nav = document.getElementById('nav');

toggle.addEventListener('click', () => {
  const open = nav.classList.toggle('is-open');
  toggle.setAttribute('aria-expanded', String(open));
});

nav.querySelectorAll('a').forEach((link) =>
  link.addEventListener('click', () => {
    nav.classList.remove('is-open');
    toggle.setAttribute('aria-expanded', 'false');
  })
);

// Footer year
  var orderPhone = '15550000000'; // the cafe's number: country code + number, digits only (no + or spaces)

  function buildOrder() {
    var msg = document.getElementById('order-msg');
    var name = document.getElementById('order-name').value.trim();
    var lines = [];
    items.forEach(function (it, i) {
      if (qty[i] > 0) lines.push(qty[i] + ' x ' + it.name + ' ($' + (it.price * qty[i]).toFixed(2) + ')');
    });
    if (lines.length === 0) { msg.textContent = 'Please pick at least one item.'; return null; }
    if (!name) { msg.textContent = 'Please enter your name.'; return null; }
    msg.textContent = '';
    return 'New order from ' + name + '\n\n' + lines.join('\n') + '\n\nTotal: $' + orderTotal().toFixed(2);
  }

  document.getElementById('send-whatsapp').addEventListener('click', function () {
    var text = buildOrder();
    if (!text) return;
    window.open('https://wa.me/' + orderPhone + '?text=' + encodeURIComponent(text), '_blank');
  });

  document.getElementById('send-sms').addEventListener('click', function () {
    var text = buildOrder();
    if (!text) return;
    window.location.href = 'sms:+' + orderPhone + '?&body=' + encodeURIComponent(text);
  });
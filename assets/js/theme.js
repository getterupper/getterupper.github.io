(function () {
    'use strict';
    var key = 'homepage-theme';
    var root = document.documentElement;
    var system = window.matchMedia('(prefers-color-scheme: dark)');
    var preference = null;
    try { preference = localStorage.getItem(key); } catch (e) {}
    if (preference !== 'light' && preference !== 'dark') preference = null;

    function apply() {
        var dark = preference ? preference === 'dark' : system.matches;
        root.setAttribute('data-theme', dark ? 'dark' : 'light');
        var button = document.querySelector('.theme-toggle');
        if (button) {
            button.hidden = false;
            button.setAttribute('aria-pressed', String(dark));
            button.setAttribute('aria-label', dark ? 'Switch to light mode' : 'Switch to dark mode');
            button.title = dark ? 'Switch to light mode' : 'Switch to dark mode';
        }
    }
    apply(); // Set the theme before styles load to avoid a light flash.
    if (system.addEventListener) system.addEventListener('change', apply);
    document.addEventListener('DOMContentLoaded', function () {
        apply();
        var button = document.querySelector('.theme-toggle');
        if (!button) return;
        button.addEventListener('click', function () {
            preference = root.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
            try { localStorage.setItem(key, preference); } catch (e) {}
            apply();
        });
    });
    window.addEventListener('storage', function (event) {
        if (event.key !== key && event.key !== null) return;
        preference = event.newValue === 'dark' || event.newValue === 'light' ? event.newValue : null;
        apply();
    });
}());

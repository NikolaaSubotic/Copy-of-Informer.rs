var telefon = document.getElementById('telefon');
var telefon_meni = document.querySelector('.navigacioni_meni_telefon');

function setExpandedState(isExpanded) {
    telefon.setAttribute('aria-expanded', isExpanded ? 'true' : 'false');
}

function otvoriMeni() {
    var otvoren = telefon_meni.classList.toggle('hide');
    setExpandedState(!otvoren);
}

if (telefon && telefon_meni) {
    telefon.setAttribute('role', 'button');
    telefon.setAttribute('tabindex', '0');
    telefon.setAttribute('aria-label', 'Otvori ili zatvori navigacioni meni');
    setExpandedState(false);

    telefon.addEventListener('click', otvoriMeni);
    telefon.addEventListener('keydown', function (event) {
        if (event.key === 'Enter' || event.key === ' ') {
            event.preventDefault();
            otvoriMeni();
        }
    });

    telefon_meni.addEventListener('click', function (event) {
        if (event.target.tagName === 'A') {
            telefon_meni.classList.add('hide');
            setExpandedState(false);
        }
    });

    document.addEventListener('keydown', function (event) {
        if (event.key === 'Escape') {
            telefon_meni.classList.add('hide');
            setExpandedState(false);
        }
    });
}

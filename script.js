let mesTaches = [];

document.getElementById('taskForm').addEventListener('submit', function(e) {
    e.preventDefault();
    
    let tache = {
        id: Date.now(),
        titre: document.getElementById('titre').value,
        sousTitre: document.getElementById('sousTitre').value,
        message: document.getElementById('message').value,
        email: document.getElementById('email').value,
        date: document.getElementById('date').value,
        fini: false
    };
    
    mesTaches.push(tache);
    
    document.getElementById('titre').value = '';
    document.getElementById('sousTitre').value = '';
    document.getElementById('message').value = '';
    document.getElementById('email').value = '';
    document.getElementById('date').value = '';
    
    montrerTaches();
});

function montrerTaches() {
    let conteneur = document.getElementById('tasksContainer');
    conteneur.innerHTML = '';
    
    if (mesTaches.length === 0) {
        conteneur.innerHTML = '<div class="empty-state">Pas encore de tâches !</div>';
        return;
    }
    
    for (let i = 0; i < mesTaches.length; i++) {
        let tache = mesTaches[i];
        let carte = document.createElement('div');
        
        if (tache.fini) {
            carte.className = 'task-card completed';
        } else {
            carte.className = 'task-card';
        }
        
        let html = '<div class="task-header"><div><div class="task-title">' + tache.titre + '</div>';
        
        if (tache.sousTitre) {
            html += '<div class="task-subtitle">' + tache.sousTitre + '</div>';
        }
        
        html += '</div></div>';
        
        if (tache.message) {
            html += '<div class="task-message">' + tache.message + '</div>';
        }
        
        html += '<div class="task-meta">';
        
        if (tache.email) {
            html += '<div class="meta-item meta-email">' + tache.email + '</div>';
        }
        
        if (tache.date) {
            html += '<div class="meta-item meta-date">' + tache.date + '</div>';
        }
        
        html += '</div><div class="task-actions"><label class="checkbox-wrapper">';
        html += '<input type="checkbox" onclick="changerEtat(' + tache.id + ')"';
        
        if (tache.fini) {
            html += ' checked';
        }
        
        html += '><span class="checkbox-label">';
        
        if (tache.fini) {
            html += 'Fini';
        } else {
            html += 'Marque comme fini';
        }
        
        html += '</span></label>';
        html += '<button class="btn-delete" onclick="effacerTache(' + tache.id + ')">🗑️ Supprimer</button>';
        html += '</div>';
        
        carte.innerHTML = html;
        conteneur.appendChild(carte);
    }
}

function changerEtat(id) {
    for (let i = 0; i < mesTaches.length; i++) {
        if (mesTaches[i].id === id) {
            if (mesTaches[i].fini === true) {
                mesTaches[i].fini = false;
            } else {
                mesTaches[i].fini = true;
            }
            break;
        }
    }
    montrerTaches();
}

function effacerTache(id) {
    let nouvelleListe = [];
    for (let i = 0; i < mesTaches.length; i++) {
        if (mesTaches[i].id !== id) {
            nouvelleListe.push(mesTaches[i]);
        }
    }
    mesTaches = nouvelleListe;
    montrerTaches();
}

montrerTaches();
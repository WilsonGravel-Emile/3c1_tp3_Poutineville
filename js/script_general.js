/* 
    Ceci est le script général du site web, controle les boutons et le changement de langues
    @author Emile Lucas Wilson
*/


// Les refs

const oBurger = document.querySelector(".burger");
const navLinks = document.querySelector(".nav-links");
const btnMenu = document.querySelector(".submenu-toggle");
/**
 * Retourne la classe is-open quand l'utilisateur clique sur le bouton burger grâce à : 
 *  - .toggle > permet d'ajouter la et enlever la classe isOpen
 *  - .setAttribute("aria-expanded"...) permet d'ajouter l'attribut is-open au bouton burger
 * @param string is-open permet d'ouvrir le menu sur css
 * @return string aria-expanded permet de retourner true ou false pour le bouton burger
 */
oBurger.addEventListener("click", () =>{
    const isOpen = navLinks.classList.toggle("is-open");
    oBurger.classList.toggle("is-open", isOpen);
    oBurger.setAttribute("aria-expanded", String(isOpen));
})

/**
 * Retourne l'attribut true à aria-expanded pour le submenu
 *  - au lieu de .toggle la classe is-open on met aria-expanded de false/true
 */
btnMenu.addEventListener("click", () =>{
    const isExpanded = btnMenu.getAttribute ("aria-expanded") === "true";
    btnMenu.setAttribute("aria-expanded", String(!isExpanded));
})
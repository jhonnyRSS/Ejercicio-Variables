let personaje = prompt("Di el nombre del personaje:");
let lugar = prompt("di el lugar de tu aventura:");
let objeto = prompt("cual sera el objeto escontrado:");
let sentimiento = prompt("¿cuentame algo?");
let personaje2 = prompt("Dime el nombre de tu amigo:");
const NOMBRE = prompt("¿SI? o ¿NO?");

let histori1 =
`<p>En un lugar del que no recuerdo <b>${lugar},</b> un señor que decía ser mago llamado <b>${personaje}</b> me contó una historia sobre un <b>${objeto}</b> que le ayudaría a recuperar su fuerza, pero como no tenía compañeros, buscó ayuda en mí. Yo le respondí: <b>${NOMBRE}</b>, y él me contó una historia muy rara <b>${sentimiento}</b> sobre sus aventuras de bares a lo largo de sus viajes...
otro mago llamado <b>${personaje2}</b> estaba tan feliz que me regalo mil modenas de oro y decidí irme corriendo y no ayudarlo FIN...</p>`;

document.write(histori1);
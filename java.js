alert("Esta es mi página werb con Javascript Interno");
let nombreUsuario = prompt("Por favor, introduce tu nombre:");
let mensajeBienvenida = "Bienvenido/a a mi web, " + nombreUsuario;
document.writeln(mensajeBienvenida)
var edadUsuario = parseInt(prompt("Dime tu edad: "));
if (edadUsuario >= 18) {
   document.writeln("   Acceso concedido: Eres mayor de edad")
} else{
   window.location.href = "menor18.html";
}
 function ejecutarMensaje() {
    alert("En la Atenas del siglo V a. C., el conflicto entre Sócrates y los sofistas enfrentó la búsqueda de una verdad universal contra el relativismo y la persuasión política. Mientras los sofistas cobraban por enseñar retórica y oratoria para triunfar en la asamblea partiendo de que no existen verdades absolutas sino convenciones sociales, Sócrates dialogaba de forma gratuita mediante la mayéutica con el fin de alcanzar definiciones universales sobre la justicia y el bien. Para Sócrates, la virtud era conocimiento y la ética guiaba la vida humana (intelectualismo moral), mientras que para los sofistas el lenguaje y el saber funcionaban como herramientas de poder, éxito y prestigio social.");
 }
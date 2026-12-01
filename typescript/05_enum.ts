console.log('Enumeraciones en TypeScript:');
enum Color {
    Rojo = "Rojo",
    Verde = "Verde",
    Azul = "Azul"
}

const colorFavorito: Color = Color.Verde;
console.log(`Mi color favorito es: ${colorFavorito}`);

enum Estado {
    Activo = 1,
    Inactivo,
    Pendiente
}

const estadoActual: Estado = Estado.Activo;
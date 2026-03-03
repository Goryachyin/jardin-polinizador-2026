export const NavbarGobMX = () => {
    return (
        <nav className="w-full text-white">
            <div className="mx-auto flex w-full max-w-6xl items-center justify-between px-4 py-3 lg:px-6">

                {/* Logo Gobierno de México */}
                <a
                    href="https://www.gob.mx/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center"
                    title="El portal único del gobierno"
                >
                    <img
                        src="https://framework-gb.cdn.gob.mx/landing/img/logoheader.svg"
                        alt="Gobierno de México"
                        className="h-8 w-auto"
                    />
                </a>

                {/* Navegación */}
                <div className="hidden items-center gap-8 text-sm font-medium lg:flex">
                    <a
                        href="https://www.gob.mx/gobierno"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="transition duration-200 hover:text-white hover:brightness-125"
                        title="Gobierno"
                        style={{ color: "white" }}
                    >
                        Gobierno
                    </a>

                    <a
                        href="https://www.participa.gob.mx/"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="transition duration-200 hover:text-white hover:brightness-125"
                        title="Participación Ciudadana"
                        style={{ color: "white" }}
                    >
                        Participa
                    </a>

                    <a
                        href="https://datos.gob.mx/"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="transition duration-200 hover:text-white hover:brightness-125"
                        title="Datos Abiertos"
                        style={{ color: "white" }}
                    >
                        Datos
                    </a>

                    <a
                        href="https://www.gob.mx/busqueda"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="transition duration-200 hover:text-white hover:brightness-125"
                        title="Buscar"
                        style={{ color: "white" }}
                    >
                        Buscar
                    </a>
                </div>
            </div>
        </nav>
    )
}

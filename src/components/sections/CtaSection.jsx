export const CtaSection = () => {
    return (
        <section className="bg-polli-teal text-white">
            <div className="mx-auto flex max-w-6xl flex-col gap-10 px-6 py-12">
                <div className="grid gap-10 lg:grid-cols-[1.2fr,1fr] lg:items-start">
                    <div className="grid gap-8 md:grid-cols-2">
                        <div className="space-y-3">
                            <h5 className="text-lg font-semibold">Dirección</h5>
                            <p className="text-sm leading-relaxed text-white/85">
                                Avenida Instituto Tecnológico Km. 6.5, S/N, Col. El Cayaco, C. P. 39905, Acapulco de Juárez, Guerrero.
                            </p>

                            <h5 className="pt-4 text-lg font-semibold">Contacto</h5>
                            <p className="text-sm leading-relaxed text-white/85">
                                Email: dir_acapulco@tecnm.mx<br />
                                Conmutador:<br />
                                (744) 442-9010<br />
                                (744) 442-9011
                            </p>
                        </div>

                        <div className="space-y-3">
                            <h5 className="text-lg font-semibold">Enlaces</h5>
                            <div className="flex flex-col gap-2 text-sm text-white/90">
                                <a
                                    href="https://consultapublicamx.plataformadetransparencia.org.mx/vut-web/faces/view/consultaPublica.xhtml#inicio"
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="transition hover:text-white"
                                >
                                    Portal de Obligaciones de Transparencia
                                </a>
                                <a
                                    href="https://home.inai.org.mx/"
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="transition hover:text-white"
                                >
                                    INAI
                                </a>
                                <a href="#" className="transition hover:text-white">
                                    Buzón de Sugerencias
                                </a>
                            </div>

                            <h5 className="pt-4 text-lg font-semibold">Número de Visitas</h5>
                            <p className="text-xl font-semibold">4,213,508</p>
                        </div>
                    </div>

                    <div className="overflow-hidden rounded-2xl border border-white/20 shadow-xl shadow-black/20">
                        <iframe
                            title="Mapa TecNM Campus Acapulco"
                            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d15273.613825322547!2d-99.81340031198549!3d16.85592495937817!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x85ca5a0221bd1623%3A0x2162d17e99742acb!2sInstituto%20Tecnol%C3%B3gico%20de%20Acapulco!5e0!3m2!1ses-419!2smx!4v1582150053706!5m2!1ses-419!2smx"
                            width="100%"
                            height="320"
                            allowFullScreen=""
                            loading="lazy"
                            className="w-full border-0"
                            referrerPolicy="no-referrer-when-downgrade"
                        />
                    </div>
                </div>

                <hr className="border-white/25" />

                <div className="flex flex-col items-center gap-2 text-center text-sm text-white/80">
                    <p>©Copyright 2026 TecNM campus Acapulco - Todos los Derechos Reservados</p>
                    <a
                        href="https://acapulco.tecnm.mx/wp-content/uploads/2025/07/OFICIO-662-AvisoDePrivacidad.pdf"
                        className="font-semibold text-white transition hover:text-white/90"
                    >
                        Aviso de Privacidad
                    </a>
                    <p>Última actualización: 12/01/2026</p>
                </div>
            </div>
        </section>
    )
}

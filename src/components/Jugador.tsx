import { useState } from "react";

export default function Jugador({ nombre, cc, victorias, empates, cambio }: { nombre: string, cc: string, victorias: number, empates: number, cambio: (n: string) => void }) {
    const [nombreJugador, setNombreJugador] = useState(nombre);
    const [editar, setEditar] = useState(true);
    const [previewUrl, setPreviewUrl] = useState("user.svg");

    const [visible, setVisible] = useState(false);

    const handleChange = (e: any) => {
        const file = e.target.files?.[0];
        if (!file) return;

        if (previewUrl) {
            URL.revokeObjectURL(previewUrl);
        }

        setPreviewUrl(URL.createObjectURL(file));
    };

    return <div className="jugador">
        <div
            style={{ position: "relative", display: "inline-block" }}
            onMouseEnter={() => setVisible(true)}
            onMouseLeave={() => setVisible(false)}
        >
            <img hidden={!editar} onClick={() => setEditar(!editar)} src={previewUrl} alt="Insertar una imagen de avatar" width={200} />
            {visible && (
                <div id="tooltip">
                    Victorias: {victorias} - Empates: {empates}
                </div>
            )}
        </div>
        <h1 hidden={!editar}>{nombre} - {cc}</h1>
        <input hidden={editar} type="file" name="" id="" onChange={handleChange} />
        <input hidden={editar} disabled={editar} type="text" value={nombreJugador} onChange={(e) => setNombreJugador(e.target.value)} />
        <button onClick={() => { setEditar(!editar); if (!editar) cambio(nombreJugador) }}>{!editar ? 'Guardar' : 'Editar'}</button>

    </div>
}
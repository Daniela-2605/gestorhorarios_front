export interface Horario {

    id?: number;

    profesor: number;

    materia: number;

    espacio: number;

    dia: string;

    hora_inicio: string;

    hora_fin: string;

    activo: boolean;

    fecha_creacion?: string;

}
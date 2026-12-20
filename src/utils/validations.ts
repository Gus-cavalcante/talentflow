export function validarNome(nome:string): boolean{
    return nome.trim() !== ''
}

export function validarEmail(email: string): boolean{
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())
}
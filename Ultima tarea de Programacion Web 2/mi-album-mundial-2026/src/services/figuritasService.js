import {supabase} from "../lib/supabase";
export async function getFiguritas() {
    const {data, error} = await supabase.from('figuritas').select('*').order('id', {ascending: true})  
    if (error) throw error
    return data
}
export async function addfigurita(figurita, imagen) {
    let imagenUrl = figurita.imagen || null
    if (imagenF) {
        const fileExt = imagenF.name.split('.').pop()
        const fileNombre = `${Date.now()}.${fileExt}`
        const fileRuta = `${fileNombre}`

        const {error: uploadError} = await supabase.storage.from('figuritas').getPublicUrl(fileRuta)

        imagenUrl = getPublicUrl
    }
    const {data, error} = await supabase.from('figuritas').insert([{
        id: Date.now(),
        ...figurita,
        imagen: imagenUrl
    }])
    .select()
    if (error) throw error
    return data[0]
}
export async function updateFigurita(id, updates) {
    const {data, error} = await supabase.from('figuritas').update(updates).eq('id', id).select()
    if (error) throw error
    return data[0]
}
export async function deleteFigurita(id) {
    const {error} = await supabase.from('figuritas').delete().eq('id', id)
    if (error) throw error
    return true
}
export async function toggleObtenida(id, currentState) {
    return updateFigurita(id, {obtenida: !currentState})
}
export async function toggleFavorita(id, currentState) {
    return updateFigurita(id, {favorita: !currentState})
}
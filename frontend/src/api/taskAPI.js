const base = async ({path = '', body, method = 'GET'} = {}) => {
    try {
        const res = await fetch(`http://127.0.0.1:8000/api/tasks/${path}`, {
            method : method,
            body : JSON.stringify(body),
            headers : {
                'Content-Type': 'application/json'
            }
        })
        if (!res.ok) throw new Error(`HTTP Error: ${res.status}`)
        if (res.status === 204) return null
        const data = await res.json()
        return data
    } catch (err) {
        throw err
    }
}

export const listTasks = () => base()
export const AddTask = (body) => (base({
    method : 'POST',
    body : body
}))
export const updateTask = (body, id) => (base({
    method : 'PUT',
    body : body,
    path : `${id}/`
}))
export const deleteTasks = (id) => (base({
    method : 'DELETE',
    path : `${id}/`
}))

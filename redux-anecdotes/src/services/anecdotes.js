import axios from 'axios'

const baseUrl = 'http://localhost:3001/anecdotes'

const getAll = async () => {
    const response = await axios.get(baseUrl)
    return response.data
}

const createNew = async (content) => {
    const object = { content, votes: 0 }
    const response = await axios.post(baseUrl, object)
    return response.data
}

const update = async (newObject) => {
    const anecdoteUrl = baseUrl.concat(`/${newObject.id.toString()}`)

    const response = await axios.put(anecdoteUrl, newObject)
    return response.data
}

export default { getAll, createNew, update }
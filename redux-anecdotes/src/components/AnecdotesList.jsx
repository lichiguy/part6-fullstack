import { useSelector, useDispatch } from 'react-redux'
import { voteAnecdote } from '../reducers/anecdoteReducer'
import { setNotification } from '../reducers/notificationReducer'

const AnecdotesList = () => {
    const dispatch = useDispatch()
    const anecdotes = useSelector(({ filter, anecdotes }) => {
        return filter === ''
            ? anecdotes
            : anecdotes
                .filter(anecdote => anecdote
                    .content
                    //.toLowerCase()
                    .includes(filter))
    })

    const vote = (id, content) => {
        dispatch(voteAnecdote(id))
        dispatch(setNotification(`You voted '${content}'`, 5))
        /*setTimeout(() => {
            dispatch(clearNotification())
        }, 5000)*/
    }


    return (
        <div>
            {[...anecdotes].sort((a, b) => b.votes - a.votes).map(anecdote =>
                <div key={anecdote.id}>
                    <div>
                        {anecdote.content}
                    </div>
                    <div>
                        has {anecdote.votes}
                        <button onClick={() => vote(anecdote.id, anecdote.content)}>vote</button>
                    </div>
                </div>
            )}
        </div>
    )
}

export default AnecdotesList
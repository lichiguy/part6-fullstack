import { createSlice } from "@reduxjs/toolkit";

const notificationSlice = createSlice({
    name: 'notification',
    initialState: '',
    reducers: {
        setNotificationText(state, action) {
            return action.payload
        },
        clearNotification() {
            return ''
        }
    }
})

export const { clearNotification, setNotificationText } = notificationSlice.actions
export default notificationSlice.reducer

export const setNotification = (notification, time) => {
    return dispatch => {
        dispatch(setNotificationText(notification))
        setTimeout(() => {
            dispatch(clearNotification())
        }, time * 1000)
    }
}
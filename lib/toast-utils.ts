import Toast from 'react-native-toast-message';

export const showSuccessToast = (title: string, des?: string) =>
    Toast.show({ type: 'success', text1: title, text2: des });  

export const showErrorToast = (title: string, des?: string) =>
    Toast.show({ type: 'error', text1: title, text2: des });

export const showInfoToast = (title: string, des?: string) =>
    Toast.show({ type: 'info', text1: title, text2: des });
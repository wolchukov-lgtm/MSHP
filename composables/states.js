export function useTheme() {
    return useState('theme', ()=> 'white')
}

export function useThemes() {
    let themes = ref(['white', 'dark'])
    return useState('theme', ()=> themes)
}

export function useColour() {
    return useState('colour', ()=> 'yellow')
}

export function useColours() {
    let colours = ref(['yellow', 'lime', 'red', 'blue'])
    return useState('colour', ()=> colours)
}
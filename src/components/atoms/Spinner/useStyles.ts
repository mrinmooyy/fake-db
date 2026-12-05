

type Components = 
'spinner-root' 

function layoutStyles({styles, component}: {styles: any, component: Components}) {
    const layoutStyleJson = {
        'spinner-root': {
            width: styles?.size,
            height: styles?.size
        }
    }
    return layoutStyleJson[component];
}

function themeStyles({styles, component}: {styles: any, component: Components}) {
    const themeStyleJson = {
        'spinner-root': {
        }
    }   
    return themeStyleJson[component];
}

export { 
    layoutStyles, 
    themeStyles 
}
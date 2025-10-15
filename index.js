const array = [8, 9, 20, 21 ,19 , 18, 25]

console.log(array);

const arraySorted = array.filter((e)=>e >=18)

console.log(arraySorted);

function divisible(array, number){
    return array.filter((e)=>e%number === 0).reduce((prev, current)=>prev + current,0);
}

console.log(divisible(array, 5));

let formatString = (s, ...format) => {
    let modified = s;
    for(let i=0;i<format.length;i++){
        if(modified.indexOf("{" + i + "}") !==-1){
            modified = modified.replace("{" + i + "}", format[i])
        }
    }
    return modified;
}

console.log(formatString("un {0} este {1} ","calut", "dragut"));

const sampleArray = [1, 2, 3, 4, 5];

const map = (array, transformation)=>{
    const result = [];
    for(const element of array){
        result.push(transformation(element))
    }
    return result
}

console.log(map(sampleArray,(e)=>e*3));

const reduce = (array,callback, initialValue)=>{
    let value = initialValue;
    for(const element of array){
        value = callback(value, element)
    }
    return value;
}

console.log(reduce(sampleArray,(prev, current)=>prev+current, 0));

const sampleDictionary = ["este"]

const sampleText = `
    javascript
    este
    minunat
`

const check = (text, dictionary)=>{
    const candidate = text.split(`\n`).map(e=>e.trim()).filter(e=>e).map((e)=>{
        if(dictionary.includes(e)){
            let chars = e.split("");
                for (let i = 1; i < chars.length - 1; i++) {
                    chars[i] = "*";
                }
                return chars.join("");
        }
        return e
    })
    return candidate.reduce((prev, current)=>prev + " "+current);
}

console.log(check(sampleText, sampleDictionary));

const laptops = [
    {
        brand: 'HP',
        processor: 'i5',
        ram: 8
    },
    {
        brand: 'Lenovo',
        processor: 'i5',
        ram: 16
    },
    {
        brand: 'Acer',
        processor: 'i5',
        ram: 8
    },
    {
        brand: 'Asus',
        processor: 'i7',
        ram: 8
    },
    {
        brand: 'HP',
        processor: 'i7',
        ram: 8
    },
]

const getSortedObjects = (array, key, s) => {
    return array.sort((a, b) => {
        if (a[key] === s && b[key] !== s) return -1; 
        if (a[key] !== s && b[key] === s) return 1; 
        return 0; 
    });
};

console.log(getSortedObjects(laptops, "brand", "HP"));

const arrayNumber = [1,2,3,4,5];

const medie = arrayNumber.reduce((prev, current)=>prev+current)/arrayNumber.length;

console.log(medie);




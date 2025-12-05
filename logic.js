var arr = ['aaaaabbbbbbbcccccccccczzzzzzzzzz'];

var result = arr.map(str => {
    let obj = {};
    let count = 1;

    for (let i = 1; i <= str.length; i++) {
        if (str[i] === str[i - 1]) {
            count++;
        } else {
            obj[str[i - 1]] = count;
            count = 1;
        }
    }

    return obj;
});

console.log(result[0]);

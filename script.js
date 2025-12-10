// EXERCISE 1
const veryOldInventors = inventors.filter(i=>/15\d{2}/.test(i.year));
print('ex1',{
  title:"Array.prototype.filter()", 
  desc:"Filter the array of inventors into a new array containing only the inventors born in the 1500's.<br>&nbsp;&nbsp;- You have an array of inventors, each with a birth year listed by the property 'year'.<br>&nbsp;&nbsp;- Use the Array.prototype.filter() method to create a new array.<br>&nbsp;&nbsp;- The new array, 'veryOldInventors', should only include inventors born between the years 1500 and 1599.", 
  input:"[*inventors array*]", 
  func:JSON.stringify(veryOldInventors,null,1), 
  proto:`const veryOldInventors = inventors.filter(i=>/15\d{2}/.test(i.year));`
});

// EXCERCISE 2
const inventorNames = inventors.map(i => {return {first:i.first, last:i.last}});
print('ex2',{
  title:"Array.prototype.map()", 
  desc:"Map the array of inventors into a new array. This new array should only contain objects with the inventors' first and last names.<br>&nbsp;&nbsp;- For each inventor, return an object in this format: { first: 'First Name', last: 'Last Name' }.<br>&nbsp;&nbsp;- The new array should be a collection of these objects, each representing an inventor with only their first and last names.<br>&lt; Hint: Return a new object literal from the callback that looks like: { first: 'First Name', last: 'Last Name' }", 
  input:"[*inventors array*]", 
  func:JSON.stringify(inventorNames,null,1), 
  proto:`const inventorNames = inventors.map(i => {return {first:i.first, last:i.last}})`
});

// EXCERCISE 3
const sortedByBirthYear = inventors.sort((a,b) => a.year - b.year);
print('ex3',{
  title:"Array.prototype.sort()", 
  desc:"Sort the inventors by birth date in ascending order (from those born furthest in the past to those born most recently).", 
  input:"[*inventors array*]", 
  func:JSON.stringify(sortedByBirthYear,null,1), 
  proto:`const sortedByBirthYear = inventors.sort((a,b) => a.year - b.year)`
});

// EXCERCISE 4
const inventorNamedAda = inventors.find(i=>/Ada/.test(i.first));
print('ex4',{
  title:"Array.prototype.find()", 
  desc:"Use Array.prototype.find() to identify the inventor with the first name 'Ada' from an array of inventor objects.<br>&nbsp;&nbsp;- You have an array of objects, each representing an inventor with various properties including their first name.<br>&nbsp;&nbsp;- Utilize the Array.prototype.find() method to locate the object for the inventor with the first name 'Ada'.<br>&nbsp;&nbsp;- Assign the found inventor object to the variable inventorNamedAda", 
  input:"[*inventors array*]", 
  func:JSON.stringify(inventorNamedAda,null,1), 
  proto:`const inventorNamedAda = inventors.find(i=>/Ada/.test(i.first))`
});

// EXCERCISE 5
const firstLast = people.map(p => p.split(' ').reverse().join(' '));
print('ex5',{
  title:"Array.prototype.map()", 
  desc:"Use the Array.prototype.map() method to reformat each name in the 'people' array. The goal is to convert names from 'Last, First' format to 'First Last' format.", 
  input:"[*people array*]", 
  func:JSON.stringify(firstLast,null,1), 
  proto:`const firstLast = people.map(p => p.split(' ').reverse().join(' '))`
});

// EXCERCISE 6
const isAdultPresent = devs.some(p => p.year>= 18);
print('ex6',{
  title:"Array.prototype.some()", 
  desc:"Determine if there is at least one person in the devs array who is 18 years old or older.<br>&nbsp;&nbsp;- You have an array of people with their respective ages.<br>&nbsp;&nbsp;- Use the Array.prototype.some() method to check if any person in the array is 18 years old or older.<br>&nbsp;&nbsp;- Store the result (true or false) in the variable 'isAdultPresent'.", 
  input:"[*devs array*]", 
  func:JSON.stringify(isAdultPresent,null,1), 
  proto:`const isAdultPresent = devs.some(p => p.year>= 18)`
});

// EXCERCISE 7
const now = Date.now();
const nineteenYears = 31556952000 * 19;
const isEveryone19OrOlder = devs.every(p => (now - Date.parse(`jan 1, ${p.year}`) > nineteenYears));
print('ex7',{
  title:"Array.prototype.every()", 
  desc:"Use Array.prototype.every() to determine if every person in the devs array is 19 years old or older.<br>&nbsp;&nbsp;- You have an array of individuals, each with their year of birth represented by the 'year' property.<br>&nbsp;&nbsp;- Use the Array.prototype.every() method to verify if every individual in the array is at least 19 years old.<br>&nbsp;&nbsp;- Store the result (true or false) in the variable 'isEveryone19OrOlder'.", 
  input:"[*devs array*]", 
  func:JSON.stringify(isEveryone19OrOlder,null,1), 
  proto:`const now = Date.now();<br>const nineteenYears = 31556952000 * 19;<br>const isEveryone19OrOlder = devs.every(p => (now - Date.parse('jan 1, {p.year}') > nineteenYears));`
});

// EXCERCISE 8
const commentById = comments.find(c => c.id===823423);
print('ex8',{
  title:"Array.prototype.find()", 
  desc:"Use Array.prototype.find() to identify and retrieve the comment object with a specific ID 823423 from an array of comment objects.<br>&nbsp;&nbsp;- Assign the found comment object to the variable 'commentById'.", 
  input:"[*comments array*]", 
  func:JSON.stringify(commentById,null,1), 
  proto:`const commentById = comments.find(c => c.id===823423)`
});

// EXCERCISE 9
const idx = comments.findIndex(c => c.id===123523);
print('ex9',{
  title:"Array.prototype.findIndex()", 
  desc:"Determine the index of the comment that has a specific ID 123523 in an array of comment objects. ", 
  input:"[*comments array*]", 
  func:JSON.stringify(idx,null,1), 
  proto:`const idx = comments.findIndex(c => c.id===123523)`
});

// LEVEL-UP 1
const totalYearsLived = inventors.reduce((a,b) => a += (b.passed - b.year)
,0);

print('exLU-1',{
  title:"Array.prototype.reduce()", 
  desc:"Calculate the combined lifespan of all the inventors using Array.prototype.reduce()", 
  input:"[*inventors array*]", 
  func:JSON.stringify(totalYearsLived,null,1), 
  proto:`const totalYearsLived = inventors.reduce((a,b) => {a += (b.passed - b.year)},0)`
});

// LEVEL-UP 2
const travelMethodCounts = travelMethods.reduce((a,b) => {a[b] ? a[b] += 1 : a[b] = 1; return a},{});
print('exLU-2',{
  title:"Array.prototype.reduce()", 
  desc:"Tallying travel methods using Array.prototype.reduce().  Count the number of times each travel method appears in the 'travelMethods' array.<br>&nbsp;&nbsp;- The resulting object should have keys as the travel methods ('car', 'truck', 'bike', etc.) and values as their respective counts.<br>&nbsp;&nbsp;- Store this object in the variable 'travelMethodCounts'.", 
  input:"[*travelMethods array*]", 
  func:JSON.stringify(travelMethodCounts,null,1), 
  proto:`const travelMethodCounts = travelMethods.reduce((a,b) => {a[b] ? a[b] += b : a[b] = 1; return a},{})`
});

// RENDERING FUNCTIONS

function print(ex,obj) {
    printToConsole(ex,obj);
    drawCard(ex,obj);
}

function printToConsole(ex,obj) {
  const desc = obj.desc?.constructor.name==='String' && obj.desc.replaceAll('<br>','\n').replaceAll('&nbsp;',' ').replaceAll('&lt;', '>') || obj.desc || null;
  const func = obj.func?.constructor.name==='String' && obj.func.replaceAll('<br>','\n').replaceAll('&nbsp;',' ') || obj.func || null;
  const proto = obj.proto?.constructor.name==='String' && obj.proto.replaceAll('<br>','\n').replaceAll('&nbsp;',' ') || obj.proto || null;
  console.log(`\n#######\nEXERCISE ${ex.replace('ex','')}\nDESCRIPTION:\n${desc}\nMY CODE: \n${proto}\nRESULT:\n${func}`);
}

function drawCard(ex,obj) {
    try {
        const card = document.createElement('div');
            card.id = ex;
            card.classList.add('card');
        const exercise = document.createElement('h2');
            exercise.innerHTML = `Exercise ${ex.replace('ex','')}`;
            exercise.classList.add('card-title');
            card.append(exercise);
        const title = document.createElement('h3');
            title.classList.add('card-title');
            title.innerHTML = obj.title;
            card.append(title);
        const descHead = document.createElement('h4');
            descHead.innerHTML = "Description:";
            card.append(descHead);
        const description = document.createElement('p');
            description.innerHTML = obj.desc;
            card.append(description);
        const result = document.createElement('section');
            result.id = 'result-section';
        const resultHead = document.createElement('h4');
            resultHead. innerHTML = "Result:";
            result.append(resultHead);
        const inputInfo = document.createElement('p');
            inputInfo.innerHTML = `<span>Input:</span> ${obj.input}`;
            inputInfo.classList.add('result');
            result.append(inputInfo);
        const output = document.createElement('p');
            output.innerHTML = `<span>Output:</span><br> ${obj.func}`;
            output.classList.add('output');
            result.append(output);
        const myCode = document.createElement('section');
        const protoHead = document.createElement('h4');
            protoHead.innerHTML = "My Code:";
            myCode.append(protoHead);
        const prototype = document.createElement('p');
            prototype.innerHTML = obj.proto;
            myCode.append(prototype);
    
        card.append(result);
        card.append(myCode);
        document.querySelector('body').append(card);
    }
    catch {
        console.warn("No document detected.");
    }
}

document.getElementById('loading').remove();
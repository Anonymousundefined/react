// const element = React.createElement('h1',{id:"heading"} , 'Hello from Reat!');
// ReactDOM.render(element, document.getElementById('root'));

const parent= React.createElement('div',{id:"parent"} , 
    React.createElement('div',{id:"child"} , 
    [ React.createElement('h1',{} , 'Hwloo'), React.createElement('h2',{} , 'Hwloo everyone')]
));
ReactDOM.render(parent, document.getElementById('root'));

console.log(parent);
function logDOMTree(element, indent = 0) {
  const prefix = ' '.repeat(indent * 2); 
  console.log(`${prefix}<${element.tagName.toLowerCase()}>`);

  
  Array.from(element.children).forEach(child => {
    logDOMTree(child, indent + 1);
  });
}
document.addEventListener("DOMContentLoaded", () => {
  logDOMTree(document.documentElement);
});


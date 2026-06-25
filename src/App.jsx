import { CORE_CONCEPTS } from './data.js';
import Header from './components/Header.jsx'
import CoreConcept  from './components/CoreConcepts.jsx';
import TabButton from './components/TabButton.jsx';
import {useState} from 'react'; //it is a react hooks : these are the fuctions that are called inside the components 

function App() {
  useState(); 

  function handleSelect(selectedButton){
    //selectedButton should be a component 
    
  }
  return (
    <div>
      <Header />
      <main>
        <section id="core-concepts">
          <h2>Core concepts</h2>
          <ul>
            <CoreConcept title = {CORE_CONCEPTS[0].title}
            description = {CORE_CONCEPTS[0].description}
            image = {CORE_CONCEPTS[0].image}  />

            <CoreConcept title = {CORE_CONCEPTS[1].title}
            description = {CORE_CONCEPTS[1].description}
            image = {CORE_CONCEPTS[1].image}  />

            <CoreConcept {...CORE_CONCEPTS[2]} />

            <CoreConcept {
              ...CORE_CONCEPTS[3]
            }  />
          </ul>
        </section>
        <section id='examples'>
          <h2>Examples</h2>
          <menu>
           <TabButton onSelect={()=>handleSelect('Components')} >Components</TabButton>
           <TabButton  onSelect={()=>handleSelect('Jsx')} >JSX</TabButton>
           <TabButton  onSelect={()=>handleSelect('Props')} >Props</TabButton>
           <TabButton  onSelect={()=>handleSelect('State')}>State</TabButton>
          </menu>
          {tabContent}
            
        </section>

        <h2>Time to get started!</h2>
      </main>
    </div>
  );
}
//props : pass data to components and make it useful
export default App;

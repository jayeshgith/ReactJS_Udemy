import { useState} from 'react'
import Header from "./components/Header/Header.jsx";
import { EXAMPLES } from "./data.js";
import CoreConcept from "./components/CoreConcepts.jsx";
import TabButton from "./components/TabButton.jsx";
import { CORE_CONCEPTS } from "./data";

function App() {
const [selectedTopic,setSelectedTopic]=  useState('');
  // let TabContent = "please select a button";
  function handleSelect(SelectedButton) {
    setSelectedTopic(SelectedButton);
    // console.log(SelectedButton);
  }

  console.log("App component re-evaluated");

  let tabContent = <p>Please select a Topic</p>
  if (selectedTopic) {
    tabContent = (
      <div id="tab-content">
        <h3>{EXAMPLES[selectedTopic].title}</h3>
        <p>{EXAMPLES[selectedTopic].description}</p>
        <pre>
          <code>{EXAMPLES[selectedTopic].code}</code></pre>
      </div>);
} 
    

  return (
    <div>
      <Header />
      <main>
        <selection id="core-concepts">
          <h2>Core Concepts</h2>
          <ul>
            {CORE_CONCEPTS.map((conceptItem) => (
              <CoreConcept key={conceptItem.title} {...conceptItem} />
            ))}
           
          </ul>
        </selection>
        <selection id="examples">
          <h2>Example</h2>
          <menu>
            <TabButton
              isSeleted={selectedTopic === "components"}
              onSelect={() => handleSelect("components")}
            >
              Components
            </TabButton>
            <TabButton
              isSeleted={selectedTopic === "jsx"}
              onSelect={() => handleSelect("jsx")}
            >
              JSX
            </TabButton>
            <TabButton
              isSeleted={selectedTopic === "props"}
              onSelect={() => handleSelect("props")}
            >
              Props
            </TabButton>
            <TabButton
              isSeleted={selectedTopic === "state"}
              onSelect={() => handleSelect("state")}
            >
              State
            </TabButton>
          </menu>

          {tabContent}
        </selection>
      </main>
    </div>
  );
}

export default App;

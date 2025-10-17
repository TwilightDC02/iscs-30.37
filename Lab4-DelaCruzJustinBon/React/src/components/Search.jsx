import { useState, useEffect } from "react";
import { Link } from "react-router"
import axios from "axios";
import Input from "./Input"
import Button from "./Button"

export default function Search() {
  const [word, setWord] = useState("default");
  const [results, setResults] = useState(null);
  const [error, setError] = useState(null);
  const [meanings, setMeanings] = useState([]);

  const handleInputChange = (e) => {
    setWord(e.target.value);
  };
  
  const handleSearch = async () => {
    setError(null);
    setResults(null);
    setMeanings([]);
    try {
      const response = await axios.get(
        `https://api.dictionaryapi.dev/api/v2/entries/en/${word}`
      );
      const data = response.data[0];
      setResults(data);
      const mappedMeanings = data.meanings.map(meaning => ({
        ...meanings,
        partOfSpeech: meaning.partOfSpeech,
        definitions: meaning.definitions,
        synonyms: meaning.synonyms,
        antonyms: meaning.antonyms,
        showSynonyms: true,
        showAntonyms: false
      }));
      setMeanings(mappedMeanings);      
    } catch (err) {
      console.error(err);
      setError("Word does not exist");
    };
  };
  
  useEffect(() => {
    handleSearch()
  }, [])

  // Handlers of synonym/antonym display work by making a copy of the meaning arrays to successfully modify the value of the boolean flags
  const handleSynonyms = (index) => {
    const tempMeanings = meanings.map((meaning, i) => {
      if (index==i){
        return {...meaning, showSynonyms: true}
      }
      return meaning;
    });
    setMeanings(tempMeanings);
  }

  const handleAntonyms = (index) => {
    const tempMeanings = meanings.map((meaning, i) => {
      if (index==i){
        return {...meaning, showAntonyms: true}
      }
      return meaning;
    });
    setMeanings(tempMeanings);
  }
  
  return (
    <div>
      <header className="flex flex-row align-center p-4 border-b">
        <h1 className="text-5xl">Bon's Dictionary</h1>
      </header>
      <main className="p-8">
        <Link to={"/posts"} className="text-blue-600 hover:underline">Check the forum page!</Link>
        <div>
          <Input name="search" type="text" placeholder="Search for a word..." value={word} onChange={handleInputChange}/>
          <Button className="m-2 w-20 h-10 bg-blue-500 text-white rounded" type="button" onClick={handleSearch}>Search</Button>
        </div>
        {error ? (
          <div className="text-red-500 pl-2">
            <p>{error}</p>
          </div>
        ) : null} 
        {results ? (
          <div className="mt-4">
            <p className="text-3xl font-bold pl-2">{results.word}</p>
            {/* Map essentially functions as the "for loop". The "index" parts are relevant since React requires a key to be given to each children created every iteration */}
            {meanings.map((meaning,meaningIndex) => (
              <div key={meaningIndex} className="mb-4 p-2">
                <h3 className="font-bold text-gray-500">{meaning.partOfSpeech}</h3>
                <ul className="list-disc list-inside">
                  {meaning.definitions.map((definition,definitionIndex) => (
                    <li key={definitionIndex}>{definition.definition}</li>
                  ))}
                </ul>
                <Button className="mt-2 bg-teal-500 text-white rounded px-2 py-1 mr-2 disabled:bg-teal-200" type="button" onClick={() => handleSynonyms(meaningIndex)} disabled={meaning.showSynonyms}>Synonyms</Button>
                <Button className="mt-2 bg-teal-500 text-white rounded px-2 py-1 disabled:bg-teal-200" type="button" onClick={() => handleAntonyms(meaningIndex)} disabled={meaning.showAntonyms}>Antonyms</Button>
                {meaning.showSynonyms ? (
                  <div className="flex flex-row text-sm text-gray-400">
                    <p>Synonyms:</p>
                    {meaning.synonyms.length == 0 ? (
                      <p className="ml-2">No synonym available</p>
                    ) : (
                      <ul className="flex flex-wrap ml-2">
                        {meaning.synonyms.map((synonym,i) => (
                          <li key={i}>{synonym}
                          {i < meaning.synonyms.length - 1 ? ', ' : '' }
                          </li>
                        ))}
                      </ul>
                    )}
                  </div>
                ) : null}
                {meaning.showAntonyms ? (
                  <div className="flex flex-row text-sm text-gray-400">
                    <p>Antonyms:</p>
                    {meaning.antonyms.length == 0 ? (
                      <p className="ml-2">No antonym available</p>
                    ) : (
                      <ul className="flex flex-wrap ml-2">
                        {meaning.antonyms.map((antonym,i) => (
                          <li key={i}>{antonym}
                          {i < meaning.antonyms.length - 1 ? ', ' : '' }
                          </li>
                        ))}
                      </ul>
                    )}
                  </div>
                ) : null}
              </div>
            ))}
          </div>
        ) : null}
      </main>
    </div>
  );
}
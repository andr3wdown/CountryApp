import { IonAvatar, IonContent, IonHeader, IonItem, IonLabel, IonList, IonPage, IonSearchbar, IonTitle, IonToolbar } from '@ionic/react';
import './Home.css';
import { CountryInfo } from '../hooks/interfaces';
import { useEffect, useState } from 'react';
import { useCountries } from '../CountryContext';
const Home: React.FC = () => {
  const {countries} = useCountries();
  const [searchTerm, setSearchTerm] = useState('')
  const [results, setResults] = useState<CountryInfo[]>([])
  useEffect(() => {
    
    if(searchTerm === ''){
      setResults([])
      return
    }
    
    const countrySearch = () : CountryInfo[] => {
      let res = countries.filter(country => country.name.common.toLowerCase().includes(searchTerm.toLowerCase()))
      res = res.sort((a, b) => {
          const nameA = a.name.common.toLowerCase();
          const nameB = b.name.common.toLowerCase();
          const search = searchTerm.toLowerCase();

          const indexA = nameA.indexOf(search);
          const indexB = nameB.indexOf(search);

          const indexDifference = indexA - indexB;

          if (indexDifference === 0) {
              return nameA.localeCompare(nameB);
          }
          
          return indexDifference;
      })
      return res
    }
    setResults(countrySearch())
  }, [countries, searchTerm])

  return (
    <IonPage>
      <IonHeader>
        <IonToolbar>
          <IonTitle>Country Info App</IonTitle>
        </IonToolbar>
      </IonHeader>
      <IonContent fullscreen>
        <IonSearchbar value={searchTerm} debounce={300} onIonChange={(e) => setSearchTerm(e.detail.value!)} />

        <IonList>
          {results.map((item: CountryInfo) => (
            <IonItem key={item.cca2}>
              <IonAvatar slot='start'>
                <img src={`https://flagsapi.com/${item.cca2}/flat/64.png`} onError={(e) => {
                  if(e.currentTarget.src !== 'https://upload.wikimedia.org/wikipedia/commons/thumb/2/2a/Flag_of_None.svg/2560px-Flag_of_None.svg.png'){
                    e.currentTarget.src = 'https://upload.wikimedia.org/wikipedia/commons/thumb/2/2a/Flag_of_None.svg/2560px-Flag_of_None.svg.png'
                  }
                }} />
              </IonAvatar>
              <IonLabel className='ion-text-wrap'>{item.name.common}</IonLabel>
            </IonItem>
          ))}
        </IonList>
      </IonContent>
    </IonPage>
  );
};

export default Home;

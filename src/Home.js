import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';
import Container from '@mui/material/Container';
import Stack from '@mui/material/Stack';
import Button from '@mui/material/Button';
import axios from 'axios';
import { useEffect,useState } from 'react';
import moment from 'moment/moment';
import 'moment/locale/ar-sa';

import { useTranslation } from 'react-i18next';
const Home =()=>{
  const { t, i18n } = useTranslation();
const [locale,setLocale]=useState('ar')
  function changelang(){
    if(locale==='ar'){
      setLocale('en')
      i18n.changeLanguage("en")
       setDateTime( moment().locale('en').format('dddd, MMMM Do YYYY, h:mm:ss a'))
        
    }else if(locale==='en'){
      setLocale('ar')
      i18n.changeLanguage("ar")
       setDateTime( moment().locale('ar-sa').format('dddd, MMMM Do YYYY, h:mm:ss a'))
        
    }
   
  }
   useEffect(()=>{
     i18n.changeLanguage(locale)
  },[])
  const [dateTime,setDateTime]=useState("")
 
  useEffect(()=>{
    setDateTime( moment().locale('ar-sa').format('dddd, MMMM Do YYYY, h:mm:ss a'))
  },[])
  
  const [temp,setTemp]=useState({umber:null,city:"",min:null,max:null,icon:"",desc:""})
  useEffect(()=>{
        axios.get('https://api.openweathermap.org/data/2.5/weather?lat=	24.774265&lon=46.738586&appid=d2056fc8b9eb8212e4aa5a8e1de307bd')
    .then(response=>{
      const umber = (response.data.main.temp - 273.15).toFixed(0)
      const city = response.data.name;
      const min=(response.data.main.temp_min-273.15).toFixed(0)
      const max=(response.data.main.temp_max-273.15).toFixed(0)
      const humidity=response.data.main.humidity
      const icon=response.data.weather[0].icon
      const desc=response.data.weather[0].description
      const main=response.data.weather[0].main
      setTemp({umber,city,min,max,icon,desc,main ,humidity})
            console.log(response.data)
    })
  },[])

    return(
        < >
          <Container  maxWidth="sm" sx={{ height:"100vh",display:"flex",justifyContent:'center',alignItems:'center',color:'white'}}>
               <Box direction={locale==='ar'?'rtl':'ltr'} sx={{ width: '100%', maxWidth: 500 ,background:"white" , borderRadius:'10px' ,backgroundColor:"rgba(11, 87, 230, 0.75)",boxShadow:"10px 10px 10px black" }}>
                <div style={{ display:'flex',justifyContent:'end',alignItems:'end', padding:"0px 10px"}}>
                    <Typography variant="h1" gutterBottom style={{marginRight:'0px'}}>
                   {t(temp.city)}
             </Typography>
              <Typography variant="h6" style={{  display:'flex', justifyContent:"end"}} >
                {dateTime}
             </Typography>
                  
                </div>
                <hr/>  
                <div>
                <Typography variant="h3" gutterBottom style={{textAlign:'center', marginTop:'20px'}}>
                     { temp.umber}°
             </Typography>
                <Typography variant="h5" gutterBottom style={{textAlign:'center', marginTop:'-20px'}}>
                     {t(temp.desc)}
             </Typography>
                 </div> 
                 <div style={{display:'flex',justifyContent:'center',alignItems:'center', padding:"10px 0px"}}>
                   <img src={`https://openweathermap.org/img/wn/${temp.icon}@2x.png`} />
                  </div>
                 <hr/>
                 <div style={{display:'flex',justifyContent:'space-around',alignItems:'center', padding:"10px 0px"}}>
                    <Typography variant="h6" gutterBottom style={{marginRight:'0px'}}>
                     {temp.min}° /{temp.max} °
             </Typography>
              <Typography variant="h6" style={{ background:'', display:'flex', justifyContent:"end"}} >
                  { t('Temperature Range')}
             </Typography>

                      </div>
                      <div style={{display:'flex',justifyContent:'space-around',alignItems:'center', padding:"10px 0px"}}>
                    <Typography variant="h6" gutterBottom style={{marginRight:'0px'}}>
                     {temp.humidity}%
              </Typography>
              <Typography variant="h6" style={{ background:'', display:'flex', justifyContent:"end"}} >
                { t('Humidity')}
              </Typography>
                      </div>
      </Box>
  <Stack spacing={2} direction="column" sx={{display:'flex',justifyContent:"end"}}>
      <Button variant="text" onClick={changelang}>{ locale ==='ar'? 'English':'عربي'}</Button>
      </Stack>

          </Container>
    
               </>
    )
}
export default Home
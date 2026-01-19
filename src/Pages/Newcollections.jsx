import * as React from 'react';
import { experimentalStyled as styled } from '@mui/material/styles';
import Box from '@mui/material/Box';
import Paper from '@mui/material/Paper';
import Grid from '@mui/material/Unstable_Grid2';
import Typography from '@mui/material/Typography';
import i1 from "../Images/Hd1.jpeg";
import i2 from "../Images/Hd2.jpeg"
import i3 from "../Images/Hd3.jpeg"
import i4 from "../Images/A4.jpeg"
import i5 from "../Images/A5.jpeg"
import i6 from "../Images/A6.jpeg"
import i7 from "../Images/Aw8.jpeg"
import i8 from "../Images/Aw5.jpeg"
import i9 from "../Images/Aw9.jpeg"
import { Button, Link } from '@mui/material';



import Hd1sp from '../Subpage/Hd1sp';
const Item = styled(Paper)(({ theme }) => ({
  backgroundColor: theme.palette.mode === 'dark' ? '#1A2027' : '#fff',
  ...theme.typography.body2,
  padding: theme.spacing(2),
  textAlign: 'center',
  color: theme.palette.text.secondary,
}));

export default function RowAndColumnSpacing() {
    return (
       
      <Box sx={{ flexGrow: 1}}>
      <div><h1>Latest Collections(5 items)</h1></div>
       <Grid container spacing={{ xs: 2, md: 3 }} columns={{ xs: 4, sm: 8, md: 12 }}>
          <Grid xs={2} sm={4} md={4}>
          
            <Item>
           <a href='/hd1sp'><img src={i1}></img></a>
            <Typography variant="h6" color="black">
            Show pieces
        </Typography>
        <Typography variant="body1" color="black">
     <p>899/-</p> 
     set of 4 home decor show piece
        </Typography>
        
        <Button href="https://web.whatsapp.com/">
      share
    
        </Button>
        </Item>
          </Grid>
          
          <Grid xs={2} sm={4} md={4}>
            <Item><a href='/A4sp'><img src={i4}></img></a>
            <Typography variant="h6" color="black">
      Black Beat Neckpiece
        </Typography>
        <Typography variant="body1" color="black">
     <p>349/-</p> 
     Floral black neckpiece
        </Typography>
        <Button href="https://web.whatsapp.com/">
      share
    
        </Button></Item>
          </Grid>
          
          <Grid xs={2} sm={4} md={4}>
            <Item><a href='/A6sp'><img src={i6}></img></a>
            <Typography variant="h6" color="black">
      Wooden Watch
        </Typography>
        <Typography variant="body1" color="black">
     <p>1999/-</p> 
     Antique Wooden Watch 
        </Typography>
        <Button href="https://web.whatsapp.com/">
      share
    
        </Button></Item>
          </Grid>
        
          <Grid xs={2} sm={4} md={4}>
            <Item><a href='/Aw8sp'><img src={i8}></img></a>
            <Typography variant="h6" color="black">
      Art 8
        </Typography>
        <Typography variant="body1" color="black">
     <p>249/-</p> 
     Fantasy art
        </Typography>
        <Button href="https://web.whatsapp.com/">
      share
    
        </Button></Item>
          </Grid>
          <Grid xs={2} sm={4} md={4}>
            <Item><a href='/Aw9sp'><img src={i9}></img></a>
            <Typography variant="h6" color="black">
      Art 9
        </Typography>
        <Typography variant="body1" color="black">
     <p>899/-</p> 
     Batman
        </Typography>
        <Button href="https://web.whatsapp.com/">
      share
    
        </Button></Item>
          </Grid>
          
        </Grid>
        
      </Box>
      
      
     
    );
  }
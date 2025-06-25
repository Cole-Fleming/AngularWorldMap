import { Component } from '@angular/core';

@Component({
  selector: 'app-map',
  standalone: false,
  templateUrl: './map.html',
  styleUrl: './map.scss'
})

export class Map {
  async getData(){
    let url= 'https://api.worldbank.org/V2/country/'+'?format=json'
    let response = await fetch(url);
    let data = await response.json();
    let dataPath = data[1]
    let name = dataPath[0].name
    let capitol = dataPath[0].capitalCity
    let region = dataPath[0].region.value
    let income = dataPath[0].incomeLevel.value
    let longitude = dataPath[0].longitude
    let latitude = dataPath[0].latitude
            
  }







}
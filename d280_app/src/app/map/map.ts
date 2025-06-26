import { AfterViewInit, Component, ElementRef, ViewChild } from '@angular/core';

@Component({
  selector: 'app-map',
  standalone: false,
  templateUrl: './map.html',
  styleUrls: ['./map.scss']
})
export class Map implements AfterViewInit {
  @ViewChild('svgMap', { static: true }) svgMap!: ElementRef<SVGSVGElement>;

  ngAfterViewInit(): void {
    const svg = this.svgMap.nativeElement;
    const paths = svg.querySelectorAll('path');

    paths.forEach((path, index) => {
      path.addEventListener('click', () => {
        console.log(`Clicked on path index: ${index}`);
        this.onPathClick(path);
      });
    });
  }

  onPathClick(path: SVGPathElement): void {
    
    console.log('Path clicked:', path);
  }
}
    
  /*async getData(){
    onR(regionId: string): void {
    console.log(`Clicked on region: ${regionId}`);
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







}*/
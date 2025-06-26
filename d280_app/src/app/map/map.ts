import { AfterViewInit, Component, ElementRef, ViewChild, NgZone } from '@angular/core';
import { CountryService } from '../country';

@Component({
  selector: 'app-map',
  standalone: false,
  templateUrl: './map.html',
  styleUrls: ['./map.scss']
})


export class MapComponent implements AfterViewInit {
  @ViewChild('svgMap', { static: true }) svgMap!: ElementRef<SVGSVGElement>;
  selectedCountryData: any = null;

  constructor(private countryService: CountryService, private ngZone: NgZone) {}

  ngAfterViewInit(): void {
    const svg = this.svgMap.nativeElement;
    const paths = svg.querySelectorAll('path');

    paths.forEach((path, index) => {
      path.addEventListener('click', () => {
        const countryCode = path.getAttribute('id'); // Must be 2-letter ISO code
        if (countryCode) {
          this.fetchCountryData(countryCode);
        }
      });
    });
  }


  onPathClick(path: SVGPathElement): void {
    
    console.log('Path clicked:', path);
  }
fetchCountryData(code: string): void {
    this.countryService.getCountryInfo(code).subscribe({
      next: (data) => {
        if (data[1]) {
          this.selectedCountryData = data[1][0];
          console.log('Country data:', this.selectedCountryData);
        } else {
          console.warn('No data found for code:', code);
        }
      },
      error: (err) => console.error('API error:', err)
    });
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
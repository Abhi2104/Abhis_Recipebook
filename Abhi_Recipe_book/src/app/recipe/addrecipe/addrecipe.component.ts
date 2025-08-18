import { Component, OnInit } from '@angular/core';
import { OrderDetailsService } from 'src/app/services/order-details.service';

@Component({
  selector: 'app-addrecipe',
  templateUrl: './addrecipe.component.html',
  styleUrls: ['./addrecipe.component.css']
})
export class AddrecipeComponent implements OnInit {

    constructor(private service:OrderDetailsService) { }
    recipeData:any;
    foodImg:any;
    title:any;
    ingridents:any;
    recipe:any;



    ngOnInit(): void {
      this.service.getmenu().subscribe((res:any) => {
        this.recipeData = Object.keys(res).map((key) => res[key]);
      });
    }
    menu:any;
    addRecipe(img:string,title:string,ingri:string,recipe:string)
    {
      if(img!=''){
        this.menu={
          "id":this.recipeData.length +1,
          "foodImg":img,
          "title":title,
          "ingridents":ingri,
          "recipe":recipe
        };
      }
      else{
        this.menu={
          "id":this.recipeData.length +1,
          "foodImg":"https://upload.wikimedia.org/wikipedia/commons/1/14/No_Image_Available.jpg?20200913095930",
          "title":title,
          "ingridents":ingri,
          "recipe":recipe

        }
      }
      this.service.updateJson(this.menu);

    }



}

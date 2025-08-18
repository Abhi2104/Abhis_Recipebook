import { Component, OnInit } from '@angular/core';
import { OrderDetailsService } from 'src/app/services/order-details.service';

@Component({
  selector: 'app-menu',
  templateUrl: './menu.component.html',
  styleUrls: ['./menu.component.css']
})
export class MenuComponent implements OnInit {

  constructor(private service:OrderDetailsService) { }
  recipeData:any;
    
    ngOnInit() : void{
      this.service.getmenu().subscribe((res:any) => {
        this.recipeData = Object.keys(res).map((key) => res[key]);
      });
    }

    deleteElement(eleID:number){
      alert("Deleting Element at ID "+eleID);
      this.service.deleteFromJson(eleID);
    }
    menu:any;
    addRecipe(title:string,img:string,ingri:string,recipe:string){
      if(img !=''){

        this.menu={
          "id": this.recipeData.length+1,
          "title":title,
          "foodImg":img,
          "ingridents":ingri,
          "recipe":recipe
        };
      }
      else{
        this.menu={
          "id":this.recipeData.length+1,
          "title":title,
          "foodImg":"https://thumbs.dreamstime.com/z/no-image-available-icon-flat-vector-no-image-available-icon-flat-vector-illustration-132482953.jpg",
          "ingridents":ingri,
          "recipe":recipe
        };
      }
      this.service.updateJson(this.menu);
    }

    ISArray(data:any){
      return !Array.isArray(data);
    }

    

}



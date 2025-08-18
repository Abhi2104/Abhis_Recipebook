import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { OrderDetailsService } from 'src/app/services/order-details.service';

@Component({
  selector: 'app-editrecipe',
  templateUrl: './editrecipe.component.html',
  styleUrls: ['./editrecipe.component.css']
})
export class EditrecipeComponent implements OnInit {

  constructor(private param: ActivatedRoute, private service: OrderDetailsService) { }
  ngOnDestroy(): void {
    this.count = 1;
  }
  getMenuId: any;
  menuData: any;
  menuData1: any;
  menu: any;
  private count: number = 1;
  counter() {
    return this.count++;
  }
  temp: any;
  ngOnInit(): void {
    this.getMenuId = this.param.snapshot.paramMap.get('id');
    console.log(this.getMenuId, 'getmenu');
    if (this.getMenuId) {
      this.menu = this.service.getmenu()
      this.menu.subscribe((res: any) => {
        console.log("Res", res);

        this.menuData1 = Object.keys(res).map((key) => res[key]);
        console.log(this.menuData1, Object.keys(res));

        this.menuData = this.menuData1.filter((value: any) => {
          return value.id == this.getMenuId;
        });
        console.log(this.menuData, 'menudata>>');
      });    

    }


  }

  readData(title: any, ingridents: any, recipe: any) {
    title.value = this.menuData[0].title;
    ingridents.value = this.menuData[0].ingridents;
    recipe.value = this.menuData[0].recipe;
  }

  arr: any;
  updateDetails(title: string, ingridents: string, recipe: string) {
    this.getMenuId = this.param.snapshot.paramMap.get('id');
    console.log(typeof this.getMenuId, 'getmenu');
    if (this.getMenuId) {
      console.log("here");

      for (let index = 0; index < this.menuData1.length; index++) {
        console.log(typeof this.getMenuId, typeof this.menuData1[index].id, 'getmenu');
        if (this.menuData1[index].id == this.getMenuId) {
          // this.menuData1[index].foodDetails = foodDesc;
          // this.menuData1[index].foodName = foodTitle;
          // this.menuData1[index].foodReceipe = foodReceipe;
          this.arr = {
            "id": this.menuData1[index].id,
            "foodImg":this.menuData1[index].foodImg,
            "title":title,
            "ingidents":ingridents,
            "recipe":recipe
          };
          break;
        }
      }
      console.log(this.arr);
      this.service.updateByDelete(this.arr["id"], this.arr).subscribe((res : any) => {
        console.log(res);
      });
    }
  }
}




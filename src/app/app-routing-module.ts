import { NgModule } from "@angular/core";
import { RouterModule, Routes } from "@angular/router";
import { timeComponent } from "./time-component/time-component";
import { HomeComponent } from "./home-component/home-component";

const routes: Routes = [
  { path: "", component: HomeComponent },
  { path: "time", component: timeComponent },
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule],
})
export class AppRoutingModule {}

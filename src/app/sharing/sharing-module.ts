import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { SharingRoutingModule } from './sharing-routing-module';
import { Landingpage } from './landingpage/landingpage';
import { UploadShape } from './upload-shape/upload-shape';


import { FormsModule } from '@angular/forms';

@NgModule({
  declarations: [
    Landingpage,
    UploadShape
  ],
  imports: [
    CommonModule,
    SharingRoutingModule,
    FormsModule
  ]
})
export class SharingModule { }

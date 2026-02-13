import { ComponentFixture, TestBed } from '@angular/core/testing';

import { UploadShape } from './upload-shape';

describe('UploadShape', () => {
  let component: UploadShape;
  let fixture: ComponentFixture<UploadShape>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [UploadShape]
    })
    .compileComponents();

    fixture = TestBed.createComponent(UploadShape);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});

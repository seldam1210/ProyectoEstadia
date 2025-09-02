import { Routes } from '@angular/router';
import { IntroduccionComponent } from './ComponentesManual/introduccion/introduccion.component';
import { RequisitosComponent } from './ComponentesManual/requisitos/requisitos.component';
import { JavaComponent } from './ComponentesManual/java/java.component';
import { Pi4JComponent } from './ComponentesManual/pi4-j/pi4-j.component';
import { EjemplosComponent } from './ComponentesManual/ejemplos/ejemplos.component';
import { ErroresSolucionesComponent } from './ComponentesManual/errores-soluciones/errores-soluciones.component';
import { CodigoComponent } from './ComponentesManual/codigo/codigo.component';
import { MenuPComponent } from './ComponentesManual/menu-p/menu-p.component';

export const routes: Routes = [
    { path: '', redirectTo: 'menuP', pathMatch: 'full' },
    {path:'menuP',component:MenuPComponent},
    {path:'introduccion',component:IntroduccionComponent},
    {path:'requisitos',component:RequisitosComponent},
    {path:'java',component:JavaComponent},
    {path:'pi4J',component:Pi4JComponent},
    {path:'ejemplos',component:EjemplosComponent},
    {path:'codigo',component:CodigoComponent},
    {path:'erroresSoluciones',component:ErroresSolucionesComponent}
];

import { Controller, Get, Post, Delete, Put, Body, Param } from '@nestjs/common';
import { MesitaService } from './mesita.service';
@Controller('mesita')
export class MesitaController {
    constructor(public mesaService: MesitaService) { }

    @Post()
    crear(@Body() datos: any) {
        let resultado = this.mesaService.crearService(datos)
        return resultado
    }

    @Get()
    listar() {
        let res = this.mesaService.listarService()
        return res
    }

    @Put(':id')
    actualizar(@Param('id') id: any, @Body() datos: any) {
        let res = this.mesaService.actualizarService(id,datos);
        return res;
    }

    @Delete(':id')
    eliminar(@Param('id') id: any) {
        let resp = this.mesaService.eliminarService(id);
        return resp;
    }

}

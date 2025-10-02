import { Injectable, NotFoundException } from '@nestjs/common';
import { CreateOptionDto } from './dto/create-option.dto';
import { UpdateOptionDto } from './dto/update-option.dto';
import { Option } from './entities/option.entity';

@Injectable()
export class OptionsService {

    private options: Option[] = [];
    private idCounter = 1;

  create(createOptionDto: CreateOptionDto): Option {
     const newOption: Option = {
       id: this.idCounter++,
       ...createOptionDto,
     };
     this.options.push(newOption);
     return newOption;
   }
 
   findAll(): Option[] {
     return this.options;
   }
 
   findOne(id: number): Option {
     const Option = this.options.find((u) => u.id === id);
     if (!Option) {
       throw new NotFoundException(`Option with ID ${id} not found`);
     }
     return Option;
   }
 
   update(id: number, updateOptionDto: UpdateOptionDto): Option {
     const index = this.options.findIndex((u) => u.id === id);    
     if (index === -1) {
       throw new NotFoundException(`Option with ID ${id} not found`);
     }
      const updatedOption: Option = {
       id: id,
       ...updateOptionDto,
     } as Option;
 
     this.options[index] = updatedOption;
     return this.options[index];
   }
 
   remove(id: number): void {
     const index = this.options.findIndex((u) => u.id == id);
     if (index === -1) {
       throw new NotFoundException(`Option with ID ${id} not found`);
     }
     this.options.splice(index, 1);
   }
}

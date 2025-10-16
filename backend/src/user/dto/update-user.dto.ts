import { ApiProperty, PartialType } from '@nestjs/swagger';
import { CreateAlunoDto } from './create-user.dto';
import { Nationality, Sex } from '../enum';
import { Contact } from '../entities/contact.entity';

export class UpdateAlunoDto extends PartialType(CreateAlunoDto) {
    @ApiProperty()
    name: string;

    @ApiProperty()
    birthDate: Date;

    @ApiProperty()
    sex: Sex;

    @ApiProperty()
    nationality: Nationality;

    @ApiProperty({
        type: () => [Contact]
    })
    contacts: Array<Contact>

    @ApiProperty()
    cpf: string
}

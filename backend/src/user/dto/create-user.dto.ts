import { Nationality, Sex } from "../enum";
import { ApiProperty } from "@nestjs/swagger";
import { Contact } from "../entities/contact.entity";

export class CreateAlunoDto {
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
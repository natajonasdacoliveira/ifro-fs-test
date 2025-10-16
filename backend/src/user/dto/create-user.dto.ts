import { isArray, IsArray, IsDate, IsObject, IsString, Length } from "class-validator";
import { Nationality, Sex } from "../enum";
import { ApiBody, ApiProperty } from "@nestjs/swagger";

class ContactDto {
    @ApiProperty()
    emails: string[];

    @ApiProperty()
    phones: string[];
}

export class CreateUserDto {
    @ApiProperty()
    name: string;

    @ApiProperty()
    birthDate: Date;

    @ApiProperty()
    sex: Sex;

    @ApiProperty()
    nationality: Nationality;

    @ApiProperty({
        type: ContactDto
    })
    contact: {
        emails: string[],
        phones: string[]
    }

    @ApiProperty()
    cpf: string
}
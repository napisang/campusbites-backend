import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { CreateVendorDto } from './dto/create-vendor.dto';

@Injectable()
export class VendorsService {
  constructor(private prisma: PrismaService) {}

  async findAll() {
    return this.prisma.vendor.findMany();
  }

  async create(data: CreateVendorDto) {
    return this.prisma.vendor.create({
      data: data,
    });
  }

  async update(id: number, data: Partial<CreateVendorDto>) {
    return this.prisma.vendor.update({
      where: { id: id },
      data: data,
    });
  }

async remove(id: number) {
  return this.prisma.vendor.delete({
    where: { id: id },
  });
}

}
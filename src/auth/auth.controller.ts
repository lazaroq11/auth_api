import { Body, Controller, Post, Get, Request, UseGuards } from '@nestjs/common';
import type { SignInDto, SignUpDto } from './dtos/auth';
import { AuthService } from './auth.service';
import { AuthGuard } from './auth.guard';
    
@Controller('auth')
export class AuthController {
    constructor(private authService: AuthService) { }
    @Post('signup')
    async signUp(@Body() body: SignUpDto) {
        return this.authService.signup(body);
    }

    @Post('signin')
    async signIn(@Body() body: SignInDto) {
        return await this.authService.signin(body);
        
    }
    @UseGuards(AuthGuard)
    @Get('me')
    async me(@Request() request) {
        return request.user;
    }
}

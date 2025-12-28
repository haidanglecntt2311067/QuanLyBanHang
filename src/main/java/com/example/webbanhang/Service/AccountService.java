    package com.example.webbanhang.Service;

    import com.example.webbanhang.Dto.AccountDto;
    import java.util.List;
    import com.example.webbanhang.Dto.ProfileDto;
    public interface AccountService {      
        List<AccountDto> getAllAccounts();      
        AccountDto getAccountbyId(Long id);
        AccountDto saveAccount(AccountDto dto);
        void deleteAccount(Long id);    
        AccountDto login(String tendangnhap, String matkhau);
        boolean register(AccountDto dto);
        boolean changePassword(Long id, String oldPass, String newPass);
        boolean updateProfile(Long id, ProfileDto dto);
        ProfileDto getProfile(Long id);
    }

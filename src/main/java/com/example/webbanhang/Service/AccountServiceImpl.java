package com.example.webbanhang.Service;

import org.springframework.stereotype.Service;
import com.example.webbanhang.Model.Account;
import com.example.webbanhang.Model.Staff;
import com.example.webbanhang.Repository.AccountRepository;
import com.example.webbanhang.Repository.StaffRepository;
import lombok.RequiredArgsConstructor;
import com.example.webbanhang.Dto.AccountDto;
import com.example.webbanhang.Dto.ProfileDto;

import java.time.LocalDate;
import java.util.List;

@Service
@RequiredArgsConstructor
public class AccountServiceImpl implements AccountService {

    private final AccountRepository accountRepository;
    private final StaffRepository staffRepository; 

    

    private AccountDto toDto(Account a) {
        if (a == null) return null;

        AccountDto dto = new AccountDto();
        dto.setId(a.getId());
        dto.setTendangnhap(a.getTendangnhap());
        dto.setMatkhau(a.getMatkhau());
        dto.setVaitro(a.getVaitro());
        dto.setTrangthai(a.getTrangthai());
        dto.setEmail(a.getEmail());
        dto.setHoten(a.getHoten());
        dto.setNgaytao(a.getNgaytao());
        return dto;
    }

    private Account toEntity(AccountDto dto) {
        if (dto == null) return null;

        Account a = new Account();
        a.setId(dto.getId()); 
        a.setTendangnhap(dto.getTendangnhap());
        a.setMatkhau(dto.getMatkhau());
        a.setHoten(dto.getHoten());
        a.setEmail(dto.getEmail());
        a.setVaitro(dto.getVaitro());
        a.setTrangthai(dto.getTrangthai());
        a.setNgaytao(dto.getNgaytao());
        return a;
    }

    

    @Override
    public List<AccountDto> getAllAccounts() {
        return accountRepository.findAll()
                .stream()
                .map(this::toDto)
                .toList();
    }

    @Override
    public AccountDto getAccountbyId(Long id) {
        return accountRepository.findById(id)
                .map(this::toDto)
                .orElse(null);
    }

    @Override
    public AccountDto saveAccount(AccountDto dto) {
        Account entity = toEntity(dto);
        Account savedEntity = accountRepository.save(entity);
        return toDto(savedEntity);
    }

    @Override
    public void deleteAccount(Long id) {
        accountRepository.deleteById(id);
    }

    

    @Override
    public AccountDto login(String tendangnhap, String matkhau) {
        Account acc = accountRepository.findByTendangnhap(tendangnhap);
        if (acc == null) return null;
        if (!acc.getMatkhau().equals(matkhau)) return null;
        return toDto(acc);
    }

    @Override
    public boolean register(AccountDto dto) {
        if (accountRepository.existsByTendangnhap(dto.getTendangnhap())) {
            return false;
        }

        Account acc = toEntity(dto);
        acc.setNgaytao(LocalDate.now());

        if (acc.getTrangthai() == null) {
            acc.setTrangthai(1);
        }
        if (acc.getVaitro() == null) {
            acc.setVaitro("user");
        }

        accountRepository.save(acc);
        return true;
    }

    @Override
    public boolean changePassword(Long id, String oldPass, String newPass) {
        Account acc = accountRepository.findById(id).orElse(null);
        if (acc == null) return false;

        if (!oldPass.equals(acc.getMatkhau())) {
            return false;
        }

        acc.setMatkhau(newPass);
        accountRepository.save(acc);
        return true;
    }

    

    @Override
    public boolean updateProfile(Long id, ProfileDto dto) {
        Account acc = accountRepository.findById(id).orElse(null);
        if (acc == null) return false;

        
        if (dto.getHoten() != null)  acc.setHoten(dto.getHoten());
        if (dto.getEmail() != null)  acc.setEmail(dto.getEmail());
        accountRepository.save(acc);

        
        Staff staff = staffRepository.findByIdtaikhoan(id);
        if (staff == null) {
            staff = new Staff();
            staff.setIdtaikhoan(id);   
        }
        if (dto.getHoten() != null)       staff.setHoten(dto.getHoten());
        if (dto.getGioitinh() != null)    staff.setGioitinh(dto.getGioitinh());

        if (dto.getNgaysinh() != null && !dto.getNgaysinh().isEmpty()) {
            staff.setNgaysinh(LocalDate.parse(dto.getNgaysinh()));   
        }
        if (dto.getSodienthoai() != null) staff.setSodienthoai(dto.getSodienthoai());
        if (dto.getEmail() != null)       staff.setEmail(dto.getEmail());
        if (dto.getCccd() != null)        staff.setCccd(dto.getCccd());

        staffRepository.save(staff);
        return true;
    }

    @Override
    public ProfileDto getProfile(Long id) {
        Account acc = accountRepository.findById(id).orElse(null);
        if (acc == null) return null;

        Staff staff = staffRepository.findByIdtaikhoan(id);

        ProfileDto dto = new ProfileDto();
        dto.setHoten(acc.getHoten());
        dto.setEmail(acc.getEmail());
        dto.setTendangnhap(acc.getTendangnhap());
        dto.setVaitro(acc.getVaitro());

        if (staff != null) {
            dto.setGioitinh(staff.getGioitinh());
            dto.setNgaysinh(
                    staff.getNgaysinh() != null
                            ? staff.getNgaysinh().toString()
                            : null
            );
            dto.setSodienthoai(staff.getSodienthoai());
            dto.setCccd(staff.getCccd());
        }

        return dto;
    }
}

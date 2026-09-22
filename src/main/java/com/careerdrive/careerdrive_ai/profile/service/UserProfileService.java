package com.careerdrive.careerdrive_ai.profile.service;


import com.careerdrive.careerdrive_ai.auth.entity.User;
import com.careerdrive.careerdrive_ai.profile.dto.CreateProfileRequest;
import com.careerdrive.careerdrive_ai.profile.entity.UserProfile;
import com.careerdrive.careerdrive_ai.profile.repository.UserProfileRepository;
import org.springframework.stereotype.Service;


@Service
public class UserProfileService {

    //Two methods: createOrUpdate() and getProfile(). Paste back when done.

    private final UserProfileRepository userProfileRepository;

    public UserProfileService(UserProfileRepository userProfileRepository) {
        this.userProfileRepository = userProfileRepository;
    }

    public UserProfile getProfile(User user) {

        return userProfileRepository.findByUserId(user.getId())
                .orElseThrow(() -> new IllegalStateException("Profile not found"));
    }

    public UserProfile createOrUpdate(User user, CreateProfileRequest request){
        UserProfile profile = userProfileRepository.findByUserId(user.getId())
                .orElseGet(UserProfile::new);

        profile.setUser(user);
        profile.setTargetRole(request.targetRole());
        profile.setExperienceLevel(request.experienceLevel());
        profile.setGraduationYear(request.graduationYear());
        profile.setTargetCompanies(request.targetCompanies());

        return  userProfileRepository.save(profile);


    }
}


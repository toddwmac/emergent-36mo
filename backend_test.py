import requests
import sys
from datetime import datetime

class AIStoryAPITester:
    def __init__(self, base_url="https://ai-boom-explained.preview.emergentagent.com"):
        self.base_url = base_url
        self.tests_run = 0
        self.tests_passed = 0

    def run_test(self, name, endpoint, expected_status, expected_fields=None):
        """Run a single API test"""
        url = f"{self.base_url}{endpoint}"
        headers = {'Content-Type': 'application/json'}

        self.tests_run += 1
        print(f"\n🔍 Testing {name}...")
        print(f"   URL: {url}")
        
        try:
            response = requests.get(url, headers=headers, timeout=10)
            
            success = response.status_code == expected_status
            if success:
                self.tests_passed += 1
                print(f"✅ Passed - Status: {response.status_code}")
                
                # Check response data structure if expected_fields provided
                if expected_fields:
                    try:
                        data = response.json()
                        for field in expected_fields:
                            if field not in data:
                                print(f"⚠️  Warning: Expected field '{field}' not found in response")
                                return False, {}
                            else:
                                print(f"   ✓ Field '{field}' present")
                        
                        # Print data counts for verification
                        for field in expected_fields:
                            if isinstance(data[field], list):
                                print(f"   📊 {field}: {len(data[field])} items")
                            else:
                                print(f"   📊 {field}: {type(data[field])}")
                                
                        return True, data
                    except Exception as e:
                        print(f"❌ Failed to parse JSON: {str(e)}")
                        return False, {}
                else:
                    return True, response.json() if response.content else {}
            else:
                print(f"❌ Failed - Expected {expected_status}, got {response.status_code}")
                if response.content:
                    try:
                        error_data = response.json()
                        print(f"   Error details: {error_data}")
                    except:
                        print(f"   Raw response: {response.text[:200]}")
                return False, {}

        except Exception as e:
            print(f"❌ Failed - Error: {str(e)}")
            return False, {}

    def test_root_endpoint(self):
        """Test root API endpoint"""
        success, response = self.run_test(
            "Root API Endpoint",
            "/api/",
            200
        )
        return success

    def test_ai_data_endpoint(self):
        """Test AI data endpoint"""
        success, response = self.run_test(
            "AI Data Endpoint",
            "/api/ai-data",
            200,
            expected_fields=["series"]
        )
        
        # Additional verification for AI data
        if success and "series" in response:
            series_count = len(response["series"])
            print(f"   📈 Expected 8 series, got {series_count}")
            if series_count != 8:
                print(f"⚠️  Warning: Expected 8 AI series, but got {series_count}")
                
        return success

    def test_adoption_endpoint(self):
        """Test adoption data endpoint"""
        success, response = self.run_test(
            "Adoption Data Endpoint",
            "/api/adoption",
            200,
            expected_fields=["adoption_speed", "user_milestones"]
        )
        
        # Additional verification for adoption data
        if success:
            adoption_count = len(response.get("adoption_speed", []))
            milestones_count = len(response.get("user_milestones", []))
            print(f"   📊 Expected 6 adoption entries, got {adoption_count}")
            print(f"   📅 Expected 6 user milestones, got {milestones_count}")
            
        return success

    def test_comparisons_endpoint(self):
        """Test historical comparisons endpoint"""
        success, response = self.run_test(
            "Historical Comparisons Endpoint",
            "/api/comparisons",
            200,
            expected_fields=["comparisons"]
        )
        
        # Additional verification for comparisons data
        if success and "comparisons" in response:
            comparisons_count = len(response["comparisons"])
            print(f"   🏛️  Expected 5 historical comparisons, got {comparisons_count}")
            if comparisons_count != 5:
                print(f"⚠️  Warning: Expected 5 comparisons, but got {comparisons_count}")
                
        return success

    def test_all_story_data_endpoint(self):
        """Test the main all-story-data endpoint that frontend uses"""
        success, response = self.run_test(
            "All Story Data Endpoint (Main)",
            "/api/all-story-data",
            200,
            expected_fields=["series", "adoption_speed", "user_milestones", "comparisons"]
        )
        
        # Comprehensive verification for all story data
        if success:
            series_count = len(response.get("series", []))
            adoption_count = len(response.get("adoption_speed", []))
            milestones_count = len(response.get("user_milestones", []))
            comparisons_count = len(response.get("comparisons", []))
            
            print(f"   🎯 COMPREHENSIVE DATA CHECK:")
            print(f"   📈 Series: {series_count}/8 expected")
            print(f"   📊 Adoption entries: {adoption_count}/6 expected")
            print(f"   📅 User milestones: {milestones_count}/6 expected")
            print(f"   🏛️  Historical comparisons: {comparisons_count}/5 expected")
            
            all_correct = (
                series_count == 8 and 
                adoption_count == 6 and 
                milestones_count == 6 and 
                comparisons_count == 5
            )
            
            if all_correct:
                print("   ✅ All data counts match expected values!")
            else:
                print("   ⚠️  Some data counts don't match expected values")
                
        return success

def main():
    """Run all backend API tests"""
    print("🚀 Starting AI Story API Testing...")
    print("=" * 60)
    
    tester = AIStoryAPITester()
    
    # Run all tests
    tests = [
        tester.test_root_endpoint,
        tester.test_ai_data_endpoint,
        tester.test_adoption_endpoint,
        tester.test_comparisons_endpoint,
        tester.test_all_story_data_endpoint
    ]
    
    for test in tests:
        test()
    
    # Print final results
    print("\n" + "=" * 60)
    print(f"📊 FINAL RESULTS:")
    print(f"   Tests passed: {tester.tests_passed}/{tester.tests_run}")
    
    if tester.tests_passed == tester.tests_run:
        print("🎉 All backend API tests PASSED!")
        return 0
    else:
        print("❌ Some backend API tests FAILED!")
        return 1

if __name__ == "__main__":
    sys.exit(main())
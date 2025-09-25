
import React, { useState } from "react";
import { Review } from "../types/business";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { MessageSquare, Star } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { useToast } from "@/hooks/use-toast";

interface BusinessReviewsProps {
  reviews: Review[];
  businessId: string;
  className?: string;
}

const BusinessReviews: React.FC<BusinessReviewsProps> = ({ reviews = [], businessId, className }) => {
  const [showAddReview, setShowAddReview] = useState(false);
  const [reviewText, setReviewText] = useState("");
  const [rating, setRating] = useState(0);
  const { toast } = useToast();

  const handleSubmitReview = () => {
    if (rating === 0) {
      toast({
        title: "Rating required",
        description: "Please select a rating before submitting",
        variant: "destructive",
      });
      return;
    }

    if (!reviewText.trim()) {
      toast({
        title: "Review text required",
        description: "Please write something about your experience",
        variant: "destructive",
      });
      return;
    }

    // In a real app, this would be sent to backend
    toast({
      title: "Review submitted",
      description: "Thank you for your feedback!",
    });
    
    setShowAddReview(false);
    setReviewText("");
    setRating(0);
  };

  return (
    <div className={className}>
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-2">
          <MessageSquare className="h-5 w-5 text-muted-foreground" />
          <h3 className="text-lg font-medium">Reviews</h3>
          {reviews.length > 0 && (
            <span className="text-muted-foreground text-sm">({reviews.length})</span>
          )}
        </div>
        <Button variant="outline" size="sm" onClick={() => setShowAddReview(!showAddReview)}>
          {showAddReview ? "Cancel" : "Write Review"}
        </Button>
      </div>

      {showAddReview && (
        <Card className="mb-6">
          <CardContent className="pt-4">
            <div className="mb-4">
              <div className="flex items-center gap-1 mb-2">
                {[1, 2, 3, 4, 5].map((star) => (
                  <Button
                    key={star}
                    variant="ghost"
                    size="sm"
                    className="p-0 h-auto"
                    onClick={() => setRating(star)}
                  >
                    <Star
                      className={`h-6 w-6 ${
                        star <= rating ? "text-yellow-500 fill-yellow-500" : "text-gray-300"
                      }`}
                    />
                  </Button>
                ))}
              </div>
              <Textarea
                placeholder="Share your experience..."
                className="resize-none"
                rows={4}
                value={reviewText}
                onChange={(e) => setReviewText(e.target.value)}
              />
            </div>
            <div className="flex justify-end">
              <Button onClick={handleSubmitReview}>Submit Review</Button>
            </div>
          </CardContent>
        </Card>
      )}

      {reviews.length > 0 ? (
        <div className="space-y-4">
          {reviews.map((review) => (
            <Card key={review.id}>
              <CardHeader className="p-4 pb-2">
                <div className="flex items-start justify-between">
                  <div className="flex items-center gap-2">
                    <Avatar className="h-8 w-8">
                      <AvatarFallback>
                        {review.username.slice(0, 2).toUpperCase()}
                      </AvatarFallback>
                    </Avatar>
                    <div>
                      <p className="font-medium text-sm">{review.username}</p>
                      <p className="text-xs text-muted-foreground">{review.date}</p>
                    </div>
                  </div>
                  <div className="flex items-center">
                    {[...Array(5)].map((_, i) => (
                      <Star
                        key={i}
                        className={`h-4 w-4 ${
                          i < review.rating
                            ? "text-yellow-500 fill-yellow-500"
                            : "text-gray-300"
                        }`}
                      />
                    ))}
                  </div>
                </div>
              </CardHeader>
              <CardContent className="p-4 pt-2">
                <p className="text-sm">{review.comment}</p>
                
                {review.photos && review.photos.length > 0 && (
                  <div className="mt-3 flex gap-2 overflow-x-auto py-1">
                    {review.photos.map((photo, idx) => (
                      <img
                        key={idx}
                        src={photo}
                        alt={`Review photo ${idx + 1}`}
                        className="h-16 w-16 rounded-md object-cover flex-shrink-0"
                      />
                    ))}
                  </div>
                )}
              </CardContent>
            </Card>
          ))}
        </div>
      ) : (
        <Card className="border-dashed">
          <CardContent className="p-6 text-center text-muted-foreground">
            <MessageSquare className="h-8 w-8 mx-auto mb-2 opacity-50" />
            <p>No reviews yet</p>
            <p className="text-sm">Be the first to share your experience!</p>
          </CardContent>
        </Card>
      )}
    </div>
  );
};

export default BusinessReviews;

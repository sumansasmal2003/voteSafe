import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowLeft, CheckCircle } from 'lucide-react';
import { electionService } from '../../services/elections';
import { voteService } from '../../services/vote';
import Loading from '../common/Loading';
import Button from '../ui/Button';
import Modal from '../common/Modal';

const Voting = () => {
  const { electionId } = useParams();
  const navigate = useNavigate();
  const [election, setElection] = useState(null);
  const [candidates, setCandidates] = useState([]);
  const [selectedCandidate, setSelectedCandidate] = useState(null);
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [showConfirmation, setShowConfirmation] = useState(false);
  const [hasVoted, setHasVoted] = useState(false);

  useEffect(() => {
    const fetchElectionData = async () => {
      try {
        setLoading(true);
        // This would be replaced with actual API calls
        // const [electionResponse, candidatesResponse, voteStatusResponse] = await Promise.all([
        //   electionService.getElection(electionId),
        //   electionService.getCandidates(electionId),
        //   voteService.checkVoteStatus(electionId)
        // ]);

        // setElection(electionResponse.data);
        // setCandidates(candidatesResponse.data);
        // setHasVoted(voteStatusResponse.data.hasVoted);

        // Mock data for demonstration
        setTimeout(() => {
          setElection({
            _id: electionId,
            title: "Student Union Election 2023",
            description: "Election for the student union president and representatives",
            type: "student",
            constituency: "University Campus",
            status: "active"
          });

          setCandidates([
            {
              _id: "1",
              user: { name: "John Smith" },
              party: "Student Progress Party",
              agenda: "Focused on improving campus facilities and student welfare"
            },
            {
              _id: "2",
              user: { name: "Sarah Johnson" },
              party: "Campus Unity Alliance",
              agenda: "Promoting inclusivity and diverse representation"
            },
            {
              _id: "3",
              user: { name: "Michael Chen" },
              party: "Academic Excellence Party",
              agenda: "Enhancing educational resources and research opportunities"
            }
          ]);

          setHasVoted(false);
          setLoading(false);
        }, 1000);
      } catch (error) {
        console.error('Error fetching election data:', error);
        setLoading(false);
      }
    };

    fetchElectionData();
  }, [electionId]);

  const handleVote = async () => {
    try {
      setSubmitting(true);
      // This would be replaced with actual API call
      // await voteService.castVote(electionId, selectedCandidate);

      // Mock API call
      setTimeout(() => {
        setShowConfirmation(false);
        setHasVoted(true);
        setSubmitting(false);
      }, 1000);
    } catch (error) {
      console.error('Error casting vote:', error);
      setSubmitting(false);
    }
  };

  if (loading) {
    return <Loading />;
  }

  if (hasVoted) {
    return (
      <div className="container mx-auto px-4 py-8">
        <div className="max-w-2xl mx-auto bg-white rounded-lg shadow-md p-6 text-center">
          <CheckCircle className="h-16 w-16 text-green-500 mx-auto mb-4" />
          <h2 className="text-2xl font-bold text-gray-900 mb-4">You've Already Voted</h2>
          <p className="text-gray-600 mb-6">
            You have already cast your vote in the "{election?.title}" election.
            Thank you for participating!
          </p>
          <Button onClick={() => navigate('/voter/elections')}>
            Back to Elections
          </Button>
        </div>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="flex items-center mb-6">
        <Button
          variant="outline"
          onClick={() => navigate('/voter/elections')}
          className="flex items-center"
        >
          <ArrowLeft className="h-4 w-4 mr-2" />
          Back to Elections
        </Button>
      </div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="max-w-4xl mx-auto"
      >
        <div className="bg-white rounded-lg shadow-md p-6 mb-6">
          <h1 className="text-2xl font-bold text-gray-900 mb-2">{election?.title}</h1>
          <p className="text-gray-600 mb-4">{election?.description}</p>
          <div className="flex flex-wrap gap-4 text-sm text-gray-500">
            <span>Type: {election?.type}</span>
            <span>Constituency: {election?.constituency}</span>
            <span>Status: {election?.status}</span>
          </div>
        </div>

        <div className="bg-white rounded-lg shadow-md p-6">
          <h2 className="text-xl font-semibold text-gray-900 mb-6">Candidates</h2>
          <p className="text-gray-600 mb-6">Select your preferred candidate:</p>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {candidates.map((candidate, index) => (
              <motion.div
                key={candidate._id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                className={`border-2 rounded-lg p-4 cursor-pointer transition-all ${
                  selectedCandidate === candidate._id
                    ? 'border-indigo-500 bg-indigo-50'
                    : 'border-gray-200 hover:border-gray-300'
                }`}
                onClick={() => setSelectedCandidate(candidate._id)}
              >
                <div className="flex items-center">
                  <div className="flex-shrink-0 h-12 w-12 bg-indigo-100 rounded-full flex items-center justify-center mr-4">
                    <span className="text-indigo-800 font-medium">
                      {candidate.user.name.charAt(0).toUpperCase()}
                    </span>
                  </div>
                  <div>
                    <h3 className="font-medium text-gray-900">{candidate.user.name}</h3>
                    <p className="text-sm text-gray-500">{candidate.party}</p>
                  </div>
                </div>
                {candidate.agenda && (
                  <p className="text-sm text-gray-600 mt-3 line-clamp-2">{candidate.agenda}</p>
                )}
              </motion.div>
            ))}
          </div>

          {candidates.length === 0 && (
            <div className="text-center py-8 text-gray-500">
              <p>No candidates available for this election</p>
            </div>
          )}

          <div className="mt-8 flex justify-end">
            <Button
              disabled={!selectedCandidate}
              onClick={() => setShowConfirmation(true)}
            >
              Cast Vote
            </Button>
          </div>
        </div>
      </motion.div>

      <Modal
        isOpen={showConfirmation}
        onClose={() => setShowConfirmation(false)}
        title="Confirm Your Vote"
      >
        <div className="p-6">
          <p className="text-gray-600 mb-4">
            Are you sure you want to vote for{' '}
            <strong>
              {candidates.find(c => c._id === selectedCandidate)?.user.name}
            </strong>{' '}
            from {candidates.find(c => c._id === selectedCandidate)?.party}?
          </p>
          <p className="text-gray-600 mb-6">
            This action cannot be undone. Once you cast your vote, it is final.
          </p>
          <div className="flex justify-end space-x-3">
            <Button
              variant="outline"
              onClick={() => setShowConfirmation(false)}
            >
              Cancel
            </Button>
            <Button
              loading={submitting}
              onClick={handleVote}
            >
              Confirm Vote
            </Button>
          </div>
        </div>
      </Modal>
    </div>
  );
};

export default Voting;
